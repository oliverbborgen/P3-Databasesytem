import {useEffect, useState} from "react";
import {getFacilities} from "@/Api/Facility.js";
import './FacilityCSS.css'


export function FacilityListing(){
    const [facilities, setFacilities] = useState([])
    const [height, setHeight] = useState(1)

    useEffect(() => {
        (async function () {
            const data = await getFacilities();
            console.log(data)
            setFacilities(await data);
            setHeight((19.25 * Math.ceil(await data.length / 3)))
        }())
    }, []);

    function CreateFacilityCards(){
        return(
            <>
                {facilities.map(f =>(
                    <div className={'facilityCardLimit'} key={f.facilityId}>
                        <div className={'facilityCard'}>
                            <div className={'facilityTitle'}>
                                {f.name}
                            </div>
                            <div className={'facilityDesc'}>
                                {f.description}
                            </div>
                            <div className={'facilityLocation'}>
                                {f.location}
                            </div>
                            <div className={'facilityImage'}> image </div>

                        </div>
                    </div>
                ))}
            </>
        );

    }

    return(
        <div>
            <div className={'pageHeader'}>
                Facilities and Equipment
            </div>
            <div className={'containerLimit'}>
                <CreateFacilityCards/>
            </div>
            <div className={'pageBackground'} style={{
                height: 6 + height + 'vw',
                //17 per row
            }}>

            </div>
        </div>
    );
}