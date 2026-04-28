const vehicles = [

    {
        make: "Toyota", model: "Corolla", year: 2020, colour: "White", fuel: "Petrol", image: ["https://images.unsplash.com/photo-1642130204821-74126d1cb88e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://newzealandmotors.com/wp-content/uploads/2023/09/70938179-736x554.jpg", "https://img2.carmax.com/assets/25782696/hero.jpg?width=400&height=300", "https://tse3.mm.bing.net/th/id/OIP.9MjrAMITsJnonjjCRPpFbQHaFj?w=960&h=720&rs=1&pid=ImgDetMain&o=7&rm=3"]
    },
    { make: "Toyota", model: "Prius", year: 2022, colour: "Silver", fuel: "Hybrid", image: ["https://tse2.mm.bing.net/th/id/OIP.HY2ThvP_neJTAMNNY0ipkgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse2.mm.bing.net/th/id/OIP.mndNSzEhdtK5yvcGGwNJ-wHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse1.mm.bing.net/th/id/OIP.UGSJ6lTB8oYsai96X1dGKQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", "https://dealerimages.dealereprocess.com/image/upload/c_limit,f_auto,fl_lossy,w_600/v1/svp/dep/22toyotapriusleawdhybhb4ra/toyota_22priusleawdhybhb4ra_angularfront_classicsilvermetallic"] },
    {
        make: "Tesla", model: "Model 3", year: 2023, colour: "Red", fuel: "Electric", image: ["https://m.atcdn.co.uk/a/media/w1024/c30f4ac25e7e47b294fe44230a71b216.jpg", "https://tse3.mm.bing.net/th/id/OIP.gdPgtibqO3uhNaG8W51a9QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse4.mm.bing.net/th/id/OIP.TTkcP1tbouMLYPXQjL8j9QHaEK?w=1920&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3"
        ]
    },
    { make: "Tesla", model: "Model Y", year: 2024, colour: "Black", fuel: "Electric", image: ["https://images.unsplash.com/photo-1649472308100-58ea01dcd7a3?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://tse2.mm.bing.net/th/id/OIP.GmqqicEntfGGLV6NJayZlwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", "https://file.kelleybluebookimages.com/kbb/base/evox/StJ/56439/2026-Tesla-Model%20Y-front-angle3_56439_089_640x480.jpg?interpolation=high-quality&downsize=*:150", "https://tse3.mm.bing.net/th/id/OIP.ccouoFxL3ndcm92Yj_30TwHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"] },

    { make: "Ford", model: "Focus", year: 2019, colour: "Blue", fuel: "Diesel", image: ["https://images.unsplash.com/photo-1610205296456-5d12f4a6f4cd?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.clickdealer.co.uk/vehicles/6272/6272544/full/148939736.jpg", "https://static-eu.cargurus.com/images/forsale/2025/11/16/08/29/2020_ford_focus-pic-5945138091134874912-1024x768.jpeg", "https://static-eu.cargurus.com/images/forsale/2025/11/16/08/29/2020_ford_focus-pic-594982764953718847-1024x768.jpeg"] },

    { make: "Ford", model: "Mustang", year: 2021, colour: "Red", fuel: "Petrol", image: ["https://images.unsplash.com/photo-1600879766707-5a26cdb47a9a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://tse1.mm.bing.net/th/id/OIP.dwHbc0Hk5k312al5z7jLpgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse3.mm.bing.net/th/id/OIP.lCbBcYdBGs564cjkE57baAHaDL?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse3.mm.bing.net/th/id/OIP.fG-OgQVFUgFUj05kilV83wHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"] },

    { make: "BMW", model: "320i", year: 2020, colour: "Black", fuel: "Petrol", image: ["https://images.unsplash.com/photo-1655286996519-2dc6f49e8ef7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://tse3.mm.bing.net/th/id/OIP.bRNrLRJVAvBd4nCg3FEGdQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", "https://edge.pxcrush.net/dealerweb/car/cil/y3lmnl3cfdp2zuuftgri8uis7.jpg?width=1000", "https://images.dubizzle.com.eg/thumbnails/76961630-800x600.jpeg"] },

    { make: "BMW", model: "X5", year: 2022, colour: "White", fuel: "Diesel", image: ["https://images.unsplash.com/photo-1739519308619-69fe64960696?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://th.bing.com/th/id/R.cb78df9efe3074c666ce769dfb656775?rik=Ot65H4lLCH9WZA&pid=ImgRaw&r=0", "https://tse2.mm.bing.net/th/id/OIP.It5_6s7Ulqp6NnvMJF9N1QHaE8?w=2250&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse2.mm.bing.net/th/id/OIP.TvQaxVMoIahPL4PrglrpsAHaE8?w=600&h=400&rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse1.mm.bing.net/th/id/OIP.CYfOoK8L_fBJS1Cn2hA6YAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"] },

    { make: "Audi", model: "A4", year: 2019, colour: "Silver", fuel: "Petrol", image: ["https://images.unsplash.com/photo-1655284338983-2dfdd47e23af?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://www.ccarprice.com/products/Audi_A4_allroad_Premium_2024.jpg", "https://tse1.mm.bing.net/th/id/OIP.6WDVoC_XRdfd-jJ6rY6VfQHaEo?rs=1&pid=ImgDetMain&o=7&rm=3", "https://www.carsized.com/resources/audi/a4/sw/2019/ra_263000000_audi-a4-2019-rear-view_4x.png"] },

    { make: "Audi", model: "Q7", year: 2021, colour: "Black", fuel: "Diesel", image: ["https://images.unsplash.com/photo-1655283152626-80344437de77?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.unsplash.com/photo-1655283998105-7baf6cd10fc6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.unsplash.com/photo-1655283988828-365e909c00d3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.unsplash.com/photo-1754484825712-877000fd8c49?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"] },

    { make: "Mercedes", model: "C200", year: 2020, colour: "White", fuel: "Petrol", image: ["https://images.unsplash.com/photo-1748569748377-64e5be57b144?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://tse4.mm.bing.net/th/id/OIP.GTcPZgjyf7H7cNVkUaHiAQHaGF?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse3.mm.bing.net/th/id/OIP.uwvDF_JfdFzFDq5JZbTS-QHaE8?w=1536&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3", "https://www.inghamdriven.nz/wp-content/files/stock/CNM/8395/20885_01.jpg?width=860&crop=4:3&optimize=medium"] },

    { make: "Mercedes", model: "GLA", year: 2023, colour: "Blue", fuel: "Hybrid", image: ["https://images.unsplash.com/photo-1679049263115-454d7374f5d3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://tse2.mm.bing.net/th/id/OIP.JdAIRtUVQfmsH-7o3VdziAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", "https://assets.dyler.com/uploads/cars/399033/8676066/medium_872c9852-2ca1-4f7d-9974-73eafebd3a59.jpg", "https://tse4.mm.bing.net/th/id/OIP.OZ2ucSncApSXipIgMYOV6AHaFj?w=640&h=480&rs=1&pid=ImgDetMain&o=7&rm=3"] },

    { make: "Volkswagen", model: "Golf", year: 2018, colour: "Blue", fuel: "Petrol", image: ["https://images.unsplash.com/photo-1655125611330-585e7d8b6c19?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://tse2.mm.bing.net/th/id/OIP.HaGDLIrtedBXyxsF12-bQQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse4.mm.bing.net/th/id/OIP.ashbrTcphAPVM24iFpfBhgAAAA?w=400&h=267&rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse1.mm.bing.net/th/id/OIP.GzgVs93yX-HsOi7IS303DgAAAA?pid=ImgDet&w=178&h=118&c=7&dpr=1.5&o=7&rm=3"] },

    {
        make: "Volkswagen", model: "Passat", year: 2020, colour: "Silver", fuel: "Diesel", image: ["https://images.unsplash.com/photo-1630953189094-cd818fc7c3c9?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://www.thetaxicentre.com/images/new/vertu/car/volkswagen/passat/colour-swatches/metallic-reflexsilver.jpg", "https://tse1.mm.bing.net/th/id/OIP.YFYygDT9fUJ7FgLWBh1wlAHaEz?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse4.mm.bing.net/th/id/OIP._JeZvAX720JPMErx27_pbgHaE6?w=1536&h=1020&rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse3.mm.bing.net/th/id/OIP.2tlqa4D5s-S-botALHAd0QHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"]

    },

    { make: "Nissan", model: "Leaf", year: 2022, colour: "White", fuel: "Electric", image: ["https://cdn.shopify.com/s/files/1/0171/3055/3444/files/Nissan_Leaf_650.jpg?v=1601545299", "https://tse4.mm.bing.net/th/id/OIP.2GTAUDtj1Yfog3B9MIkS8wHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", "https://static0.carbuzzimages.com/wordpress/wp-content/uploads/2024/06/2025-nissan-leaf_white-36.jpg", "https://tse2.mm.bing.net/th/id/OIP.Zzy3sGk3Xg9hoy-pRkb0EgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"] },

    { make: "Hyundai", model: "Tucson", year: 2021, colour: "Black", fuel: "Hybrid", image: ["https://tse1.mm.bing.net/th/id/OIP.GmPzYdCRHdmbCJYDumHXMwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse4.mm.bing.net/th/id/OIP.uCt8kTJPz_PALXS_X5p63wHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse3.mm.bing.net/th/id/OIP.jnNHb52ZN2OHmJxNIlmFLQHaEh?w=1024&h=625&rs=1&pid=ImgDetMain&o=7&rm=3", "https://tse3.mm.bing.net/th/id/OIP.T0jRd1zs9ySF4ci_L4ZexAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"] },

    { make: "Kia", model: "Sportage", year: 2023, colour: "Red", fuel: "Petrol", image: ["https://images.unsplash.com/photo-1720594646721-09d43635faf8?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://tse1.mm.bing.net/th/id/OIP.nZXv2XTIUuir6HQ3_ZWwrwHaE6?rs=1&pid=ImgDetMain&o=7&rm=3", "https://static.cargurus.com/images/forsale/2022/09/23/00/23/2023_kia_sportage_hybrid-pic-6003607771368508247-1024x768.jpeg?io=true&width=640&height=480&fit=bounds&format=jpg&auto=webp", "https://tse1.mm.bing.net/th/id/OIP.WtDR5Bl48oUFhww3cA6AzQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", "https://www.uk-car-discount.co.uk/img/news/2024/mar/kia_sportage_2024_infra_red.jpg"] },

    { make: "Volvo", model: "XC40", year: 2022, colour: "Blue", fuel: "Electric", image: ["https://static-eu.cargurus.com/images/forsale/2024/03/25/22/45/2022_volvo_xc40-pic-1522609014579716890-1024x768.jpeg?io=true&width=640&height=480&fit=bounds&format=jpg&auto=webp", "https://tse4.mm.bing.net/th/id/OIP.dQl7xKPWO_LVkXDO7rf3_gHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", "https://autotijd.be/images/volvo/2021/c40/specs/volvo-c40-2021-specs-01-main.jpg", "https://img-ik.cars.co.za/ik-seo/carsimages/10057184/2024-Volvo-XC40-B4-Plus-Dark-Geartronic-Mild-Hybrid.jpg?v=3273179008&tr=h-267,w-400,q-80"] },

    { make: "Peugeot", model: "3008", year: 2020, colour: "Silver", fuel: "Diesel", image: ["https://carsales.pxcrush.net/carsales/car/dealer/a60f9a92df12a8bacbcdd2a97a7b4e72.jpg?pxc_method=fitfill&pxc_bgtype=self&pxc_size=720,480", "https://tse4.mm.bing.net/th/id/OIP.3EUohC-mRxmaex2cwZo3UgHaFh?rs=1&pid=ImgDetMain&o=7&rm=3", "https://www.dubicars.com/images/09e0c0/w_1300x760/honey-gidosha-used-cars-tr-llc-sole-proprietorship/051546eb-58a0-48fe-9c3f-f81628e55793.jpg", "https://tse3.mm.bing.net/th/id/OIP.4v0IFLcLPK55rp92ExjOAgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"] },

    { make: "Skoda", model: "Octavia", year: 2019, colour: "White", fuel: "Petrol", image: ["https://s.car.info/image_files/960/skoda-octavia-combi-front-side-1-974949.jpg", "https://www.cinch.co.uk/used-cars/_next/image?url=https:%2F%2Feu.cdn.autosonshow.tv%2F5213%2Fprojectcambridge%2FGM21MSV%2F06_md.jpg&w=828&q=75", "https://mpcdn.azureedge.net/vehicleimages/441141_1.jpg?cache=13", "https://images.motorpoint.co.uk/vehicles/2022-02/02/1253753/1/1024.jpg"] }

];


document.addEventListener("DOMContentLoaded", () => {

    const resultsContainer = document.getElementById("results");

    function displayVehicles(vehicleList) {

        resultsContainer.innerHTML = "";

        if (vehicleList.length === 0) {
            resultsContainer.innerHTML = "<p>No vehicles found.</p>";
            return;
        }

        vehicleList.forEach((vehicle, cardIndex) => {

            const card = document.createElement("div");
            card.classList.add("vehicle-card");


            const images = Array.isArray(vehicle.image) ? vehicle.image : [vehicle.image];

            card.innerHTML = `
                <div class="slider" data-index="0">
                    <button class="prev">❮</button>
                    <img class="main-img" src="${images[0]}" alt="${vehicle.make} ${vehicle.model}">
                    <button class="next">❯</button>
                </div>

                <h3>${vehicle.make} ${vehicle.model}</h3>
                <p><strong>Year:</strong> ${vehicle.year}</p>
                <p><strong>Colour:</strong> ${vehicle.colour}</p>
                <p><strong>Fuel:</strong> ${vehicle.fuel}</p>
            `;

            resultsContainer.appendChild(card);


            const slider = card.querySelector('.slider');
            const img = slider.querySelector('.main-img');
            const prevBtn = slider.querySelector('.prev');
            const nextBtn = slider.querySelector('.next');


            slider.setAttribute('data-index', 0);

            prevBtn.addEventListener('click', () => {
                let current = parseInt(slider.getAttribute('data-index'));
                current = (current - 1 + images.length) % images.length;
                slider.setAttribute('data-index', current);
                img.src = images[current];
            });

            nextBtn.addEventListener('click', () => {
                let current = parseInt(slider.getAttribute('data-index'));
                current = (current + 1) % images.length;
                slider.setAttribute('data-index', current);
                img.src = images[current];
            });

        });
    }

    window.searchVehicles = function () {
        const searchValue = document.getElementById("searchInput").value.toLowerCase();
        const fuelFilter = document.getElementById("fuelFilter").value;
        const colourFilter = document.getElementById("colourFilter").value;

        const filteredVehicles = vehicles.filter(vehicle => {
            const matchesSearch =
                vehicle.make.toLowerCase().includes(searchValue) ||
                vehicle.model.toLowerCase().includes(searchValue);

            const matchesFuel = fuelFilter === "" || vehicle.fuel === fuelFilter;
            const matchesColour = colourFilter === "" || vehicle.colour === colourFilter;

            return matchesSearch && matchesFuel && matchesColour;
        });

        displayVehicles(filteredVehicles);
    };


    displayVehicles(vehicles);

});