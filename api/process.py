import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
import os

_df = None


def _load_and_process():
    base = os.path.dirname(__file__)
    data_dir = os.path.join(base, "..", "data")

    # --- Swiggy ---
    swiggy = pd.read_csv(os.path.join(data_dir, "swiggy.csv"))
    swiggy = swiggy.rename(columns={
        "Restaurant": "restaurant_name",
        "Price": "price",
        "Avg ratings": "rating",
        "Food type": "cuisine",
        "City": "city",
    })
    swiggy = swiggy[["restaurant_name", "price", "rating", "cuisine", "city"]].copy()
    swiggy["platform"] = "Swiggy"

    # --- Zomato ---
    zomato = pd.read_csv(os.path.join(data_dir, "zomato_dataset.csv"))
    zomato = zomato.rename(columns={
        "Restaurant Name": "restaurant_name",
        "Delivery Rating": "rating",
        "Cuisine ": "cuisine",      # trailing space in header
        "City": "city",
        "Prices": "price",
    })
    zomato = zomato[["restaurant_name", "price", "rating", "cuisine", "city"]].copy()
    zomato["platform"] = "Zomato"

    # --- Unify ---
    df = pd.concat([swiggy, zomato], ignore_index=True)

    # Coerce numerics, drop bad rows
    df["price"] = pd.to_numeric(df["price"], errors="coerce")
    df["rating"] = pd.to_numeric(df["rating"], errors="coerce")
    df = df.dropna(subset=["price", "rating"])
    df = df[df["price"] > 0]

    # --- value_score ---
    df["value_score"] = (df["rating"] / df["price"]).round(4)

    # --- price_tier ---
    df["price_tier"] = pd.cut(
        df["price"],
        bins=[0, 100, 250, 500, np.inf],
        labels=["Budget (≤₹100)", "Mid (₹101–250)", "Premium (₹251–500)", "Luxury (₹500+)"],
    )

    # --- KMeans clustering ---
    features = df[["price", "rating"]].values
    scaler = StandardScaler()
    scaled = scaler.fit_transform(features)

    kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
    df["cluster"] = kmeans.fit_predict(scaled)

    # Auto-label: sort clusters by mean price
    cluster_means = df.groupby("cluster")["price"].mean().sort_values()
    label_map = {
        cluster_means.index[0]: "Budget",
        cluster_means.index[1]: "Mid-Range",
        cluster_means.index[2]: "Premium",
    }
    df["segment"] = df["cluster"].map(label_map)
    df = df.drop(columns=["cluster"])

    # Normalise city strings (strip whitespace)
    df["city"] = df["city"].str.strip()

    return df


def get_df() -> pd.DataFrame:
    global _df
    if _df is None:
        _df = _load_and_process()
    return _df
