import React from 'react'
import { CategoryIcon, IconArrowRight } from './ProductIcons'

export default function ProductCategoryCard({ category, onExplore }) {
  return (
    <div className="product-category-card">
      {/* Category Image Box (16:10 aspect ratio) */}
      <div className="cat-card-image-box">
        <img
          src={category.featuredImage}
          alt={category.name}
          className="cat-card-img"
          loading="lazy"
        />
        <div className="cat-card-image-overlay" aria-hidden="true"></div>
        <div className="cat-card-icon-pill">
          <CategoryIcon iconName={category.icon} className="cat-icon-svg" color="#FF6500" />
        </div>
      </div>

      {/* Navy-Blue Information Footer */}
      <div className="cat-card-footer">
        <div className="cat-card-header-row">
          <h3 className="cat-card-title">{category.name}</h3>
        </div>

        {/* Orange Decorative Underline */}
        <div className="cat-card-underline" aria-hidden="true"></div>

        <p className="cat-card-desc">
          {category.description}
        </p>

        {category.brands && category.brands.length > 0 && (
          <div className="cat-card-brands">
            <span className="cat-brands-label">Brands:</span>
            <span className="cat-brands-list">{category.brands.join(', ')}</span>
          </div>
        )}

        {/* Explore Button */}
        <button
          type="button"
          className="btn-cat-explore"
          onClick={() => onExplore(category.id)}
          aria-label={`Explore ${category.name}`}
        >
          <span>Explore</span>
          <IconArrowRight className="btn-explore-arrow" />
        </button>
      </div>
    </div>
  )
}
