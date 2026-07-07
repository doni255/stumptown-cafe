from pydantic import BaseModel
from typing import List, Optional


class MenuItem(BaseModel):
    id: Optional[int] = None
    name: str
    description: str
    price: float
    category: str
    available: bool = True


class MenuResponse(BaseModel):
    items: List[MenuItem]
    total_count: int
