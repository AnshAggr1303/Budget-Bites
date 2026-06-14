from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import math

from process import get_df

app = FastAPI(title="BudgetBites API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def _safe(val):
    """Convert numpy/pandas scalar to plain Python, replace NaN with None."""
    if isinstance(val, float) and math.isnan(val):
        return None
    try:
        return val.item()  # numpy scalar → python
    except AttributeError:
        return val


# ---------------------------------------------------------------------------
# GET /api/stats
# ---------------------------------------------------------------------------
@app.get("/api/stats")
def stats():
    df = get_df()
    price_tier_dist = (
        df["price_tier"]
        .value_counts()
        .rename_axis("tier")
        .reset_index(name="count")
        .set_index("tier")["count"]
        .to_dict()
    )
    segment_dist = (
        df["segment"]
        .value_counts()
        .to_dict()
    )
    return {
        "total": int(len(df)),
        "zomato_count": int((df["platform"] == "Zomato").sum()),
        "swiggy_count": int((df["platform"] == "Swiggy").sum()),
        "avg_price": round(float(df["price"].mean()), 2),
        "avg_rating": round(float(df["rating"].mean()), 2),
        "price_tier_dist": {str(k): int(v) for k, v in price_tier_dist.items()},
        "segment_dist": {str(k): int(v) for k, v in segment_dist.items()},
        "top_value_score": round(float(df["value_score"].max()), 2),
    }


# ---------------------------------------------------------------------------
# GET /api/clusters
# ---------------------------------------------------------------------------
@app.get("/api/clusters")
def clusters():
    df = get_df()
    sample = df.sample(n=min(5000, len(df)), random_state=42)
    return sample[["price", "rating", "segment", "platform"]].to_dict(orient="records")


# ---------------------------------------------------------------------------
# GET /api/cuisines
# ---------------------------------------------------------------------------
@app.get("/api/cuisines")
def cuisines():
    df = get_df()
    # Explode comma-separated cuisine tags, count unique restaurants per tag
    exploded = (
        df[["restaurant_name", "cuisine"]]
        .copy()
        .assign(cuisine=df["cuisine"].str.split(","))
        .explode("cuisine")
    )
    exploded["cuisine"] = exploded["cuisine"].str.strip()
    exploded = exploded[exploded["cuisine"].notna() & (exploded["cuisine"] != "")]

    counts = (
        exploded.groupby("cuisine")["restaurant_name"]
        .nunique()
        .sort_values(ascending=False)
        .head(15)
        .reset_index()
        .rename(columns={"restaurant_name": "count"})
    )
    return counts.to_dict(orient="records")


# ---------------------------------------------------------------------------
# GET /api/cities
# ---------------------------------------------------------------------------
@app.get("/api/cities")
def cities():
    df = get_df()
    result = []
    for city, group in df.groupby("city"):
        swiggy = group[group["platform"] == "Swiggy"]
        zomato = group[group["platform"] == "Zomato"]
        result.append({
            "city": city,
            "swiggy_avg_price": round(float(swiggy["price"].mean()), 2) if len(swiggy) else None,
            "zomato_avg_price": round(float(zomato["price"].mean()), 2) if len(zomato) else None,
            "swiggy_count": int(len(swiggy)),
            "zomato_count": int(len(zomato)),
            "avg_rating": round(float(group["rating"].mean()), 2),
        })
    result.sort(key=lambda x: x["swiggy_count"] + x["zomato_count"], reverse=True)
    return result


# ---------------------------------------------------------------------------
# GET /api/recommend
# ---------------------------------------------------------------------------
@app.get("/api/recommend")
def recommend(
    budget: Optional[float] = Query(None),
    cuisine: Optional[str] = Query(None),
    min_rating: Optional[float] = Query(None),
    platform: Optional[str] = Query(None),
    top_n: int = Query(10),
):
    df = get_df().copy()

    if budget is not None:
        df = df[df["price"] <= budget]
    if min_rating is not None:
        df = df[df["rating"] >= min_rating]
    if platform and platform.lower() not in ("all", ""):
        df = df[df["platform"].str.lower() == platform.lower()]
    if cuisine and cuisine.strip():
        term = cuisine.strip().lower()
        df = df[df["cuisine"].str.lower().str.contains(term, na=False)]

    df = df.sort_values("price", ascending=True)
    df = df.drop_duplicates(subset=["restaurant_name", "platform"])
    df = df.head(top_n)

    return df[
        ["restaurant_name", "price", "rating", "cuisine", "city",
         "platform", "value_score", "price_tier", "segment"]
    ].assign(
        price_tier=df["price_tier"].astype(str),
    ).to_dict(orient="records")
