# 🍽️ BudgetBites

**BudgetBites** is a food intelligence platform that transforms restaurant data from Swiggy and Zomato into actionable dining insights. Instead of functioning as a food delivery application, BudgetBites provides a premium editorial analytics experience that helps users discover the best-value restaurants across major Indian cities through data science and machine learning.

Built with a FastAPI backend and a React frontend, the platform combines restaurant datasets, performs clustering and value analysis, and delivers interactive visualizations alongside a recommendation engine.

---

## ✨ Features

### Food Intelligence Dashboard

* Explore over **131,000 restaurants** across India
* Compare Swiggy and Zomato restaurant distributions
* Analyze restaurant pricing, ratings, and cuisine trends
* Visualize restaurant clusters using machine learning
* Discover city-wise dining insights

### Restaurant Recommendation Engine

* Budget-based restaurant discovery
* Cuisine-specific filtering
* Rating threshold filtering
* Platform selection (Swiggy/Zomato)
* Value-score based recommendations

### Machine Learning Insights

* Restaurant segmentation using K-Means Clustering
* Value score computation (`rating / price`)
* Automatic budget classification
* Price tier categorization
* Interactive analytics visualizations

---

## 🏗️ Tech Stack

### Frontend

* React + Vite
* Tailwind CSS
* Recharts
* Axios
* React Router

### Backend

* FastAPI
* Pandas
* NumPy
* Scikit-learn
* Uvicorn

### Data Sources

* Swiggy Restaurant Dataset
* Zomato Restaurant Dataset

---

## 📂 Project Structure

```text
budgetbites/
├── data/
│   ├── swiggy.csv
│   └── zomato_dataset.csv
│
├── api/
│   ├── main.py
│   ├── process.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Header.jsx
│   │   │   │
│   │   │   ├── Dashboard/
│   │   │   │   ├── StatCards.jsx
│   │   │   │   ├── ClusterScatter.jsx
│   │   │   │   ├── CuisineBar.jsx
│   │   │   │   ├── CityHeatmap.jsx
│   │   │   │   └── PlatformDonut.jsx
│   │   │   │
│   │   │   ├── Recommender/
│   │   │   │   ├── SearchForm.jsx
│   │   │   │   └── ResultsTable.jsx
│   │   │   │
│   │   │   └── ui/
│   │   │       ├── SegmentChip.jsx
│   │   │       ├── PlatformBadge.jsx
│   │   │       └── ValueBar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Recommender.jsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useRestaurantData.js
│   │   │
│   │   ├── styles/
│   │   │   └── globals.css
│   │   │
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── ml-lab.ipynb
├── CLAUDE.md
└── README.md
```

---

## 📊 Dataset Overview

| Metric             | Value     |
| ------------------ | --------- |
| Total Restaurants  | ~131,048  |
| Zomato Records     | ~122,373  |
| Swiggy Records     | ~8,675    |
| Cities Covered     | 9         |
| Cuisine Categories | Hundreds  |
| Rating Range       | 2.5 – 4.6 |

### Supported Cities

* Bangalore
* Mumbai
* Delhi
* Hyderabad
* Pune
* Chennai
* Kolkata
* Jaipur
* Lucknow

---

## 🧠 Machine Learning Pipeline

The backend processes both datasets into a unified restaurant intelligence layer.

### 1. Data Standardization

Restaurant information from Swiggy and Zomato is normalized into a common schema.

```python
restaurant_name
price
rating
cuisine
city
platform
```

---

### 2. Value Score

Measures how much rating users receive relative to cost.

```python
value_score = rating / price
```

Higher values indicate better dining value.

---

### 3. Price Tier Classification

```python
pd.cut(
    price,
    bins=[0, 100, 250, 500, float("inf")]
)
```

| Tier    | Range       |
| ------- | ----------- |
| Budget  | ≤ ₹100      |
| Mid     | ₹101 – ₹250 |
| Premium | ₹251 – ₹500 |
| Luxury  | ₹500+       |

---

### 4. Restaurant Segmentation

Restaurants are clustered using:

```python
KMeans(n_clusters=3)
```

Features:

```python
[price, rating]
```

After clustering, segments are automatically labeled:

* Budget
* Mid-Range
* Premium

based on average cluster price.

---

## 🎨 Design Philosophy

BudgetBites follows a premium editorial aesthetic inspired by:

* Financial Times
* Luxury food magazines
* Modern analytics dashboards

### Design Principles

* No gradients
* No pure black
* No card shadows
* Matte surfaces only
* Subtle ghost borders
* Dense information hierarchy
* Editorial typography

### Color Palette

```css
--surface: #131312;
--surface-container-low: #1c1c1a;
--surface-container-high: #2a2a29;
--surface-container-highest: #333331;

--primary: #ffb689;
--primary-container: #fc8019;

--secondary: #ffb3af;
--secondary-container: #b1021e;

--tertiary: #4ae183;
```

### Typography

```text
Display Headlines → Manrope
Body & Data → Inter
```

---

## 📈 Dashboard Analytics

### KPI Cards

* Total Restaurants
* Average Price
* Average Rating
* Best Value Score

### Visualizations

#### Cluster Scatter Plot

Visualizes:

```text
Price vs Rating
```

Colored by:

* Budget
* Mid-Range
* Premium

---

#### Cuisine Distribution

Top cuisines ranked by restaurant count.

---

#### City Analysis

Compare:

* Average price
* Average rating
* Platform performance

across all supported cities.

---

#### Platform Share

Donut chart showing:

```text
Swiggy vs Zomato
```

market distribution.

---

## 🔍 Recommendation Engine

Users can filter restaurants using:

### Filters

* Budget
* Cuisine
* Minimum Rating
* Platform

### Output

Each recommendation includes:

* Restaurant Name
* Cuisine
* Rating
* Price
* Value Score
* Platform
* City
* Segment

Recommendations are ranked by affordability while satisfying user constraints.

---

## 🚀 API Endpoints

### Get Statistics

```http
GET /api/stats
```

Response:

```json
{
  "total": 131048,
  "zomato_count": 122373,
  "swiggy_count": 8675,
  "avg_price": 184.3,
  "avg_rating": 3.9
}
```

---

### Get Cluster Data

```http
GET /api/clusters
```

Returns sampled records for scatter visualization.

---

### Get Top Cuisines

```http
GET /api/cuisines
```

Returns the top cuisine categories.

---

### Get City Analytics

```http
GET /api/cities
```

Returns city-wise pricing and rating metrics.

---

### Get Recommendations

```http
GET /api/recommend
```

Query Parameters:

```text
budget
cuisine
min_rating
platform
top_n
```

Example:

```http
GET /api/recommend?budget=250&cuisine=North%20Indian&min_rating=4.0&top_n=10
```

---

## ⚙️ Local Development

### Backend Setup

```bash
cd api

python -m venv venv

source venv/bin/activate
# Windows:
# venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend:

```text
http://localhost:8000
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 📌 Known Data Limitations

### Pricing Differences

Zomato prices are often:

```text
Per-item prices
```

while Swiggy prices are generally:

```text
Per-person averages
```

Direct comparisons should be interpreted carefully.

---

### Extremely Low Prices

Some Zomato entries contain prices as low as:

```text
₹0.95
```

These represent item-level pricing and are retained for completeness.

---

### Rating Ceiling

Restaurant ratings range approximately between:

```text
2.5 – 4.6
```

No records reach a perfect 5.0 rating.

---

## 🔮 Future Enhancements

* Personalized recommendation engine
* Cuisine similarity search
* Sentiment analysis from reviews
* City-level trend forecasting
* Restaurant growth analytics
* Interactive geographic maps
* AI-generated dining insights
* User watchlists and favorites

---

## 👨‍💻 Author

**Ansh Agrawal**

Built as a food intelligence and analytics platform that combines machine learning with restaurant discovery to help users identify the best dining value across India's largest food delivery ecosystems.
