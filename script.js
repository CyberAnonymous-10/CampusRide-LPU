 let rides = [
            {
                name: "Aman",
                area: "Phagwara",
                route: "Phagwara to LPU",
                departure: "07:30",
                arrival: "08:00",
                vehicle: "Car",
                seats: 2
            },
            {
                name: "Rahul",
                area: "Jalandhar",
                route: "Jalandhar to LPU",
                departure: "08:00",
                arrival: "08:40",
                vehicle: "Bike",
                seats: 1
            },
            {
                name: "Rohit",
                area: "Ludhiana",
                route: "Ludhiana to LPU",
                departure: "07:00",
                arrival: "09:00",
                vehicle: "Car",
                seats: 3
            }
        ];

        function displayRides(list) {

            let output = document.getElementById("rideList");
            output.innerHTML = "";

            if (list.length === 0) {
                output.textContent = "No rides found!";
                return;
            }

            list.forEach(function(ride) {

                let card = document.createElement("div");
                card.className = "ride";

                let heading = document.createElement("h3");
                heading.textContent = ride.route;

                let details = document.createElement("p");

                details.textContent =
                    "Driver: " + ride.name +
                    " | Location: " + ride.area +
                    " | Departure: " + ride.departure +
                    " | Arrival: " + ride.arrival +
                    " | Vehicle: " + ride.vehicle +
                    " | Seats: " + ride.seats;

                let button = document.createElement("button");
                button.textContent = "Request Ride";

                button.onclick = function() {
                    requestRide(ride);
                };

                card.append(heading, details, button);
                output.appendChild(card);
            });
        }

        function searchRides() {

            let area = document.getElementById("area").value;
            let time = document.getElementById("time").value;
            let vehicle = document.getElementById("vehicle").value;

            let filtered = rides.filter(function(ride) {

                let matchArea =
                    area === "all" || ride.area === area;

                let matchVehicle =
                    vehicle === "all" || ride.vehicle === vehicle;

                let hour = Number(ride.arrival.split(":")[0]);

                let matchTime =
                    time === "all" || hour < Number(time);

                return matchArea && matchVehicle && matchTime;
            });

            displayRides(filtered);
        }

        function requestRide(ride) {

            if (ride.seats <= 0) {
                alert("No seats available!");
                return;
            }

            if (confirm("Do you want to request this ride?")) {

                ride.seats--;

                alert("Ride request submitted successfully!");

                searchRides();
            }
        }

        document.getElementById("rideForm").addEventListener(
            "submit", function(event) {

                event.preventDefault();

                let departure =
                    document.getElementById("departure").value;

                let arrival =
                    document.getElementById("arrival").value;

                if (arrival <= departure) {
                    alert("Arrival must be after departure!");
                    return;
                }

                let newRide = {
                    name: document.getElementById("name").value,
                    area: document.getElementById("location").value.trim(),
                    route: document.getElementById("route").value.trim(),
                    departure: departure,
                    arrival: arrival,
                    vehicle: document.getElementById("type").value,
                    seats: Number(document.getElementById("seats").value)
                };

                rides.push(newRide);

                alert("Your ride has been posted!");

                document.getElementById("rideForm").reset();

                searchRides();
            }
        );

        function calculateCost() {

            let petrol = Number(
                document.getElementById("petrol").value
            );

            let people = Number(
                document.getElementById("people").value
            );

            let result = document.getElementById("result");

            if (petrol <= 0 || !Number.isFinite(petrol)) {
                result.textContent = "Enter a valid petrol cost!";
                return;
            }

            let share = petrol / people;

            result.textContent =
                "Each Person Pays: ₹" + share.toFixed(2);
        }
        
        displayRides(rides);