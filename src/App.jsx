import Header from "./components/NavBar";
import CategorySection from "./components/CategorySection";
import HeroSection from "./components/HeroSection";
import Types from "./components/Types";
import NewlyArrivedBrands from "./components/NewlyArrived";
import TrendingProducts from "./components/TrendingProducts";
import OfferBanners from "./components/AppPromo";
import BestSellingProducts from "./components/BestSeller";
import DiscountSubscription from "./components/Discount";
import PopularProducts from "./components/Popular";
import JustArrived from "./components/JustArrived";
import RecentBlogSection from "./components/BlogSection";
import AppPromotionSection from "./components/Banner";
import SearchTagsAndFeatures from "./components/Amenity";
import Footer from "./components/Footer";


export default function App() {
  return (
  <div >
       <Header />
       <CategorySection />
       <HeroSection />
       <Types />
       <NewlyArrivedBrands />
       <TrendingProducts />
       <OfferBanners />
       <BestSellingProducts />
       <DiscountSubscription />
       <PopularProducts />
       <JustArrived />
       <RecentBlogSection />
       <AppPromotionSection />
       <SearchTagsAndFeatures />
       <Footer />
  </div>
  );
}
