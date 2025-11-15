// import ContactInfo from "@/components/ContactInfo";
import Navbar from "@/components/Navbar";
import HeroSlideshow from "@/components/HeroSlideshow";
import FloatingContacts from "@/components/FloatingContacts";
import TaxiRental from "@/components/TaxiRental";
import PilgrimageTours from "@/components/PilgrimageTours";
// import DreamDestinations from "@/components/DreamDestinations";
// import WorldDestinations from "@/components/WorldDestinations";
// import OtherServices from "@/components/OtherServices";
import Testimonials from "@/components/Testimonials";
import CustomPackage from "@/components/CustomPackage";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import AboutUs from "@/components/AboutUs";

const Index = () => {
    return (
        <div className="relative">
            {/* Contact Info Bar */}
            {/* <ContactInfo /> */}

            {/* Navigation */}
            <Navbar />

            {/* Hero Section with Slideshow */}
            <HeroSlideshow />
            

            <AboutUs />

            {/* Raj Taxi Rental */}
            <TaxiRental />

            {/* Pilgrimage Tours */}
            <PilgrimageTours />

            {/* Dream Destinations */}
            {/* <DreamDestinations /> */}

            {/* Dream Places to Go in the World */}
            {/* <WorldDestinations /> */}

            {/* Other Services */}
            {/* <OtherServices /> */}

            {/* Testimonials */}
            <Testimonials />

            {/* Custom Package */}
            <CustomPackage />

            {/* Contact Form */}
            <ContactForm />

            {/* Footer */}
            <Footer />

            {/* Floating Contact Buttons */}
            <FloatingContacts />
        </div>
    );
};

export default Index;
