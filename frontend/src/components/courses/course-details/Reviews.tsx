// src/components/courses/course-details/Reviews.tsx
"use client"
import Image from "next/image";
import img_1 from "@/assets/img/courses/review-author.png"; // Image d'auteur d'avis par défaut
import { useTranslation } from 'next-i18next'; // Pour la traduction

interface ReviewsProps {
    reviewsAvgRating: number | undefined;
    // Si l'API renvoie des avis spécifiques, vous pouvez ajouter: reviews: ReviewData[];
}

const Reviews = ({ reviewsAvgRating }: ReviewsProps) => {
    const { t } = useTranslation("common");

    // Données d'avis statiques pour l'affichage des barres de progression,
    // à remplacer par des données API si disponibles
    const review_data = [
        { id: 1, rating: 5, width: "80", reviewCount: 2 },
        { id: 2, rating: 4, width: "50", reviewCount: 1 },
        { id: 3, rating: 3, width: "0", reviewCount: 0 },
        { id: 4, rating: 2, width: "0", reviewCount: 0 },
        { id: 5, rating: 1, width: "0", reviewCount: 0 },
    ];

    return (
        <div className="courses__rating-wrap">
            <h2 className="title">{t("courseDetails.reviewsTab")}</h2>
            <div className="course-rate">
                <div className="course-rate__summary">
                    <div className="course-rate__summary-value">{reviewsAvgRating ? reviewsAvgRating.toFixed(1) : "0.0"}</div>
                    <div className="course-rate__summary-stars">
                        {/* Afficher les étoiles en fonction de reviewsAvgRating */}
                        {[...Array(5)].map((_, i) => (
                            <i key={i} className={`fas fa-star ${i < Math.floor(reviewsAvgRating || 0) ? '' : 'text-gray-300'}`}></i>
                        ))}
                    </div>
                    <div className="course-rate__summary-text">
                        {/* Le nombre total d'avis devrait venir de l'API */}
                        12 {t("courseDetails.ratings")}
                    </div>
                </div>
                <div className="course-rate__details">
                    {review_data.map((item) => (
                        <div key={item.id} className="course-rate__details-row">
                            <div className="course-rate__details-row-star">
                                {item.rating}
                                <i className="fas fa-star"></i>
                            </div>
                            <div className="course-rate__details-row-value">
                                <div className="rating-gray"></div>
                                <div className="rating" style={{ width: `${item.width}%` }} title={`${item.width}%`}></div>
                                <span className="rating-count">{item.reviewCount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Section pour écrire un avis (peut être un formulaire) */}
            <div className="course-review-form mt-40">
                <h3 className="title">{t("courseDetails.writeReview")}</h3>
                <form>
                    <div className="form-group">
                        <label htmlFor="rating">{t("courseDetails.yourRating")}:</label>
                        {/* Ajoutez ici un composant de notation par étoiles */}
                        <div className="rating-input flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                                <i key={i} className="far fa-star text-yellow-500 cursor-pointer"></i> // Exemple d'étoiles cliquables
                            ))}
                        </div>
                    </div>
                    <div className="form-group mt-3">
                        <label htmlFor="review">{t("courseDetails.yourReview")}:</label>
                        <textarea id="review" className="form-control" rows={5} placeholder={t("courseDetails.yourReview")}></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary mt-3">{t("courseDetails.submitReview")}</button>
                </form>
            </div>

            {/* Exemple d'avis statique, à remplacer par des avis dynamiques de l'API */}
            <div className="course-review-head mt-40">
                <div className="review-author-thumb">
                    <Image src={img_1} alt="img" width={60} height={60} style={{ borderRadius: '50%', objectFit: 'cover' }} />
                </div>
                <div className="review-author-content">
                    <div className="author-name">
                        <h5 className="name">Jura Hujaor <span>{t("courseDetails.daysAgo", { count: 2 })}</span></h5>
                        <div className="author-rating">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                        </div>
                    </div>
                    <h4 className="title">The best LMS Design System</h4>
                    <p>Maximus ligula eleifend id nisl quis interdum. Sed malesuada tortor non turpis semper bibendum nisi porta, malesuada risus nonerviverra dolor. Vestibulum ante ipsum primis in faucibus.</p>
                </div>
            </div>
        </div>
    )
}

export default Reviews
