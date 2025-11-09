import { useLoaderData, useParams } from 'react-router';
import { useEffect, useState } from 'react';
import ServiceDetailsCard from '../Component/ServiceDetailsCard';
import Header from '../Component/Header';
import Footer from '../Component/Footer ';

const ServiceDetails = () => {
    const { id } = useParams(); // ✅ call as function
    const data = useLoaderData(); // Array of services
    const [appdata, setAppData] = useState(null);

    useEffect(() => {
        if (data && Array.isArray(data)) {
            const selected = data.find(item => item.id == id);
            setAppData(selected || {}); // fallback to empty object
        }
    }, [data, id]);

    console.log('Selected appdata:', appdata);

    return (
        <div>
            <Header />
            <div className="w-11/12 mx-auto">
                {appdata ? (
                    <ServiceDetailsCard appdata={appdata} />
                ) : (
                    <p>Loading...</p>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default ServiceDetails;
