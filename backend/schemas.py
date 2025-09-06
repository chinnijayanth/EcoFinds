from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    username: str
    full_name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    username: Optional[str] = None
    full_name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None

class User(UserBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# Product schemas
class ProductBase(BaseModel):
    title: str
    description: Optional[str] = None
    category: str
    price: float
    image_url: Optional[str] = None

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    image_url: Optional[str] = None
    is_available: Optional[bool] = None

class Product(ProductBase):
    id: int
    is_available: bool
    seller_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    seller: User
    
    class Config:
        from_attributes = True

# Cart schemas
class CartItemBase(BaseModel):
    product_id: int
    quantity: int = 1

class CartItemCreate(CartItemBase):
    pass

class CartItem(CartItemBase):
    id: int
    user_id: int
    created_at: datetime
    product: Product
    
    class Config:
        from_attributes = True

# Purchase schemas
class PurchaseItemBase(BaseModel):
    product_id: int
    quantity: int
    price: float

class PurchaseItem(PurchaseItemBase):
    id: int
    product: Product
    
    class Config:
        from_attributes = True

class PurchaseBase(BaseModel):
    total_amount: float
    status: str = "pending"

class PurchaseCreate(PurchaseBase):
    items: List[PurchaseItemBase]

class Purchase(PurchaseBase):
    id: int
    buyer_id: int
    created_at: datetime
    items: List[PurchaseItem]
    
    class Config:
        from_attributes = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Search and filter schemas
class ProductSearch(BaseModel):
    query: Optional[str] = None
    category: Optional[str] = None
    min_price: Optional[float] = None
    max_price: Optional[float] = None
    limit: int = 20
    offset: int = 0
