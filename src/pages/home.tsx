import useFetchProductInfo from "../hooks/usefetchProductInfo.tsx"
import HomePageContent from "../components/homePageContent.tsx";

const Home = () => {
    {
        useFetchProductInfo();
    }
    return (
        <>
            <HomePageContent/>
        </>
    )
}
export default Home