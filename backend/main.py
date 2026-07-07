from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from models import MenuItem, MenuResponse

app = FastAPI(title="Stumptown Cafe API")

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HealthResponse(BaseModel):
    status: str
    message: str


@app.get("/", response_model=HealthResponse)
async def root():
    return {"status": "ok", "message": "Welcome to Stumptown Cafe API"}


@app.get("/health", response_model=HealthResponse)
async def health_check():
    return {"status": "healthy", "message": "API is running"}


# Sample menu items
menu_items = [
    MenuItem(id=1, name="Espresso", description="Strong shot of espresso", price=3.50, category="Coffee"),
    MenuItem(id=2, name="Cappuccino", description="Espresso with steamed milk", price=4.50, category="Coffee"),
    MenuItem(id=3, name="Latte", description="Espresso with hot milk", price=4.75, category="Coffee"),
    MenuItem(id=4, name="Croissant", description="Buttery French pastry", price=4.00, category="Pastry"),
    MenuItem(id=5, name="Blueberry Muffin", description="Fresh blueberry muffin", price=3.75, category="Pastry"),
]


@app.get("/api/v1/menu", response_model=MenuResponse)
async def get_menu():
    return {"items": menu_items, "total_count": len(menu_items)}


@app.get("/api/v1/menu/{item_id}", response_model=MenuItem)
async def get_menu_item(item_id: int):
    for item in menu_items:
        if item.id == item_id:
            return item
    return {"detail": "Item not found"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
