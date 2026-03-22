import { useState } from "react";
import EventSection from "../components/EventSection";
import HeroSection from "../components/HeroSection";

const Home = () => {

    const [search, setSearch] = useState('');

    return (
        <>
            <HeroSection onSearch={setSearch}/>
            <EventSection search={search}/>
        </>
    )
}

export default Home;