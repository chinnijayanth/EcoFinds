from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from database import get_db
from models import User, Product
from schemas import Product as ProductSchema, ProductCreate, ProductUpdate, ProductSearch
from auth import get_current_user

router = APIRouter()

# Predefined categories
CATEGORIES = [
    "Electronics",
    "Clothing",
    "Books",
    "Furniture",
    "Sports",
    "Toys",
    "Home & Garden",
    "Automotive",
    "Beauty & Health",
    "Other"
]

@router.get("/categories")
def get_categories():
    return {"categories": CATEGORIES}

@router.post("/", response_model=ProductSchema)
def create_product(
    product: ProductCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if product.category not in CATEGORIES:
        raise HTTPException(status_code=400, detail="Invalid category")
    
    db_product = Product(
        title=product.title,
        description=product.description,
        category=product.category,
        price=product.price,
        image_url=product.image_url or "https://via.placeholder.com/300x200?text=Product+Image",
        seller_id=current_user.id
    )
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@router.get("/", response_model=List[ProductSchema])
def get_products(
    search: ProductSearch = Depends(),
    db: Session = Depends(get_db)
):
    query = db.query(Product).filter(Product.is_available == True)
    
    # Apply filters
    if search.query:
        query = query.filter(
            or_(
                Product.title.ilike(f"%{search.query}%"),
                Product.description.ilike(f"%{search.query}%")
            )
        )
    
    if search.category:
        query = query.filter(Product.category == search.category)
    
    if search.min_price is not None:
        query = query.filter(Product.price >= search.min_price)
    
    if search.max_price is not None:
        query = query.filter(Product.price <= search.max_price)
    
    # Apply pagination
    products = query.offset(search.offset).limit(search.limit).all()
    return products

@router.get("/{product_id}", response_model=ProductSchema)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@router.put("/{product_id}", response_model=ProductSchema)
def update_product(
    product_id: int,
    product_update: ProductUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    if product.seller_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this product")
    
    # Update fields
    if product_update.title is not None:
        product.title = product_update.title
    if product_update.description is not None:
        product.description = product_update.description
    if product_update.category is not None:
        if product_update.category not in CATEGORIES:
            raise HTTPException(status_code=400, detail="Invalid category")
        product.category = product_update.category
    if product_update.price is not None:
        product.price = product_update.price
    if product_update.image_url is not None:
        product.image_url = product_update.image_url
    if product_update.is_available is not None:
        product.is_available = product_update.is_available
    
    db.commit()
    db.refresh(product)
    return product

@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    if product.seller_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this product")
    
    db.delete(product)
    db.commit()
    return {"message": "Product deleted successfully"}

@router.get("/user/my-products", response_model=List[ProductSchema])
def get_my_products(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    products = db.query(Product).filter(Product.seller_id == current_user.id).all()
    return products
