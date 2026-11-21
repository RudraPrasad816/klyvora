import { AboutUs } from "../components/AboutUs"
import { Features } from "../components/Features"
import { HowItWorks } from "../components/HowItWorks"
import { Testimonials } from "../components/Testimonials"
import { ContactUs } from "../components/ContactUs"
import { Footer } from "../components/Footer"

export const Home = () => {
    return (
        <main>
            <section className="h-[100dvh] bg-white dark:bg-black text-black dark:text-white">
            <div className="container h-full m-auto flex items-center justify-center">
                <div className="w-full flex flex-col items-center">
                    <h1 className="text-4xl">Manage all your project in one place</h1>
                    <h3 className="text-lg">create, manage, update, track all your project with the team by login to our site</h3>
                </div>

                <div className="w-full flex items-center">
                    <img src="/images/sites/heroright.png" alt="hero" className="animate-floatingHero scale-[1.1]" />
                </div>
            </div>
        </section>

        <AboutUs />
        <Features />
        <HowItWorks />
        <Testimonials />
        <ContactUs />
        <Footer />
        </main>
    )
}
