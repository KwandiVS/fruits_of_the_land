/* ===========================
   FRUITS OF THE LAND DEMO
=========================== */

/* ===========================
   MOCK DATABASE
=========================== */

const recommendations = [
    "Tomatoes are in high demand in Manzini markets this month.",
    "Consider planting spinach to improve household nutrition.",
    "Rainfall forecasts indicate favorable conditions for maize.",
    "Join a shared transport route to reduce delivery costs."
];

const farmers = [
    {
        name: "Sipho Dlamini",
        product: "Roma Tomatoes",
        location: "Manzini",
        quantity: "250kg available"
    },
    {
        name: "Thandi Mkhonta",
        product: "Fresh Eggs",
        location: "Mbabane",
        quantity: "600 eggs/week"
    },
    {
        name: "Musa Mabuza",
        product: "Potatoes",
        location: "Nhlangano",
        quantity: "2 tonnes available"
    },
    {
        name: "Zanele Hlophe",
        product: "Spinach",
        location: "Siteki",
        quantity: "150 bundles"
    }
];

const buyers = [
    {
        name: "Mbabane Grill Shisanyama",
        need: "Eggs & Vegetables",
        frequency: "Weekly Orders"
    },
    {
        name: "Fresh Basket Supermarket",
        need: "Potatoes",
        frequency: "Monthly Contracts"
    },
    {
        name: "Manzini Community Buyers",
        need: "Mixed Produce",
        frequency: "Daily"
    },
    {
        name: "Swazi School Feeding Programme",
        need: "Vegetables",
        frequency: "Term Contracts"
    }
];

const transportRoutes = [
    {
        route: "Manzini → Mbabane",
        capacity: 6,
        cost: 120
    },
    {
        route: "Nhlangano → Matsapha",
        capacity: 4,
        cost: 90
    },
    {
        route: "Siteki → Mbabane",
        capacity: 3,
        cost: 150
    }
];

const contracts = [
    {
        id: "FTL-2026-001",
        buyer: "Fresh Basket Supermarket",
        supplier: "Musa Mabuza Farms",
        product: "2 tonnes potatoes monthly",
        status: "Active"
    },
    {
        id: "FTL-2026-002",
        buyer: "Mbabane Grill",
        supplier: "Thandi Poultry",
        product: "300 eggs weekly",
        status: "Pending"
    },
    {
        id: "FTL-2026-003",
        buyer: "School Feeding Programme",
        supplier: "Zanele Produce",
        product: "Spinach bundles",
        status: "Guaranteed"
    }
];

const equipment = [
    {
        title: "5 ha Grazing Land",
        location: "Shiselweni",
        price: "E2,500/month"
    },
    {
        title: "Tractor Rental",
        location: "Lubombo",
        price: "E700/day"
    },
    {
        title: "Poultry Incubator",
        location: "Manzini",
        price: "E300/week"
    },
    {
        title: "Irrigation Pump Service",
        location: "Mbabane",
        price: "E450/day"
    }
];

const encyclopedia = [
    {
        title: "Fall Armyworm",
        description:
            "Major maize pest. Monitor leaves and apply control early."
    },
    {
        title: "Newcastle Disease",
        description:
            "Highly contagious poultry disease prevented by vaccination."
    },
    {
        title: "Roma Tomatoes",
        description:
            "Profitable variety suitable for fresh markets."
    },
    {
        title: "Broiler Feed Guide",
        description:
            "Starter, grower, and finisher feeding stages."
    },
    {
        title: "Spinach",
        description:
            "Iron-rich crop with relatively short growing periods."
    },
    {
        title: "Potatoes",
        description:
            "High-demand crop suitable for cooler conditions."
    }
];

/* ===========================
   SCROLL
=========================== */

function scrollToSection(id) {
    document
        .getElementById(id)
        .scrollIntoView({
            behavior: "smooth"
        });
}

/* ===========================
   COUNTERS
=========================== */

function animateCounter(id, target, prefix = "", suffix = "") {

    let count = 0;

    const element = document.getElementById(id);

    const increment = Math.ceil(target / 100);

    const interval = setInterval(() => {

        count += increment;

        if (count >= target) {
            count = target;
            clearInterval(interval);
        }

        element.textContent =
            prefix +
            count.toLocaleString() +
            suffix;

    }, 20);
}

/* ===========================
   RECOMMENDATIONS
=========================== */

function loadRecommendations() {

    const container =
        document.getElementById("recommendations");

    recommendations.forEach(item => {

        container.innerHTML += `
            <div class="recommendation-item">
                ${item}
            </div>
        `;
    });
}

/* ===========================
   FARMERS
=========================== */

function loadFarmers() {

    const container =
        document.getElementById("farmersList");

    farmers.forEach(farmer => {

        container.innerHTML += `
            <div class="market-card">

                <h4>${farmer.name}</h4>

                <p><strong>Product:</strong>
                ${farmer.product}</p>

                <p><strong>Location:</strong>
                ${farmer.location}</p>

                <p><strong>Availability:</strong>
                ${farmer.quantity}</p>

            </div>
        `;
    });
}

/* ===========================
   BUYERS
=========================== */

function loadBuyers() {

    const container =
        document.getElementById("buyersList");

    buyers.forEach(buyer => {

        container.innerHTML += `
            <div class="market-card">

                <h4>${buyer.name}</h4>

                <p><strong>Needs:</strong>
                ${buyer.need}</p>

                <p><strong>Frequency:</strong>
                ${buyer.frequency}</p>

            </div>
        `;
    });
}

/* ===========================
   TRANSPORT
=========================== */

function loadTransport() {

    const body =
        document.getElementById("transportBody");

    transportRoutes.forEach((route, index) => {

        body.innerHTML += `
            <tr>

                <td>${route.route}</td>

                <td id="capacity-${index}">
                    ${route.capacity}
                </td>

                <td>E${route.cost}</td>

                <td>

                    <button
                        onclick="joinRoute(${index})">

                        Join Route

                    </button>

                </td>

            </tr>
        `;
    });
}

function joinRoute(index) {

    const route = transportRoutes[index];

    if (route.capacity > 0) {

        route.capacity--;

        document.getElementById(
            `capacity-${index}`
        ).textContent = route.capacity;

        alert(
            "You've joined the transport route!"
        );

    } else {

        alert(
            "This route is fully booked."
        );
    }
}

/* ===========================
   CONTRACTS
=========================== */

function loadContracts() {

    const container =
        document.getElementById(
            "contractsContainer"
        );

    contracts.forEach(contract => {

        container.innerHTML += `
            <div class="contract-card">

                <h3>${contract.id}</h3>

                <p>
                <strong>Buyer:</strong>
                ${contract.buyer}
                </p>

                <p>
                <strong>Supplier:</strong>
                ${contract.supplier}
                </p>

                <p>
                <strong>Product:</strong>
                ${contract.product}
                </p>

                <p>
                <strong>Status:</strong>
                ${contract.status}
                </p>

                <p>
                Platform-backed guarantee available.
                </p>

            </div>
        `;
    });
}

/* ===========================
   EQUIPMENT
=========================== */

function loadEquipment() {

    const container =
        document.getElementById(
            "equipmentContainer"
        );

    equipment.forEach(item => {

        container.innerHTML += `
            <div class="equipment-card">

                <h3>${item.title}</h3>

                <p>${item.location}</p>

                <p>${item.price}</p>

                <button
                    class="primary-btn"
                    onclick="alert('Demo booking submitted.')">

                    Book

                </button>

            </div>
        `;
    });
}

/* ===========================
   ASSISTANT
=========================== */

function askAssistant() {

    const input =
        document.getElementById(
            "assistantInput"
        );

    const question =
        input.value.toLowerCase();

    const response =
        document.getElementById(
            "assistantResponse"
        );

    let answer =
        "I couldn't find an exact answer. Consult your local extension officer.";

    if (
        question.includes("mbabane")
    ) {

        answer =
            "Near Mbabane, potatoes, spinach, and cabbage perform well due to cooler conditions.";
    }

    else if (
        question.includes("poultry")
    ) {

        answer =
            "Start with a small flock, vaccinate regularly, and secure a reliable feed supplier.";
    }

    else if (
        question.includes("drought")
    ) {

        answer =
            "Sweet potatoes, sorghum, and drought-resistant legumes are good options.";
    }

    else if (
        question.includes("tomato")
    ) {

        answer =
            "Tomatoes remain profitable when linked to buyers before harvest.";
    }

    response.textContent = answer;
}

/* ===========================
   ENCYCLOPEDIA
=========================== */

function renderEncyclopedia(items) {

    const container =
        document.getElementById(
            "encyclopediaResults"
        );

    container.innerHTML = "";

    items.forEach(item => {

        container.innerHTML += `
            <div class="encyclopedia-card">

                <h3>${item.title}</h3>

                <p>${item.description}</p>

            </div>
        `;
    });
}

function searchEncyclopedia() {

    const search =
        document.getElementById(
            "encyclopediaSearch"
        ).value.toLowerCase();

    const filtered =
        encyclopedia.filter(item =>

            item.title
                .toLowerCase()
                .includes(search)

            ||

            item.description
                .toLowerCase()
                .includes(search)
        );

    renderEncyclopedia(filtered);
}

/* ===========================
   CHARTS
=========================== */

function loadCharts() {

    new Chart(
        document.getElementById("userChart"),
        {
            type: "line",

            data: {

                labels: [
                    "Year 1",
                    "Year 2",
                    "Year 3",
                    "Year 4",
                    "Year 5"
                ],

                datasets: [{

                    label: "Users",

                    data: [
                        2500,
                        15000,
                        50000,
                        120000,
                        250000
                    ],

                    borderColor: "#6A0DAD",

                    backgroundColor:
                        "rgba(106,13,173,0.2)",

                    fill: true
                }]
            }
        }
    );

    new Chart(
        document.getElementById("revenueChart"),
        {
            type: "bar",

            data: {

                labels: [
                    "Y1",
                    "Y2",
                    "Y3",
                    "Y4",
                    "Y5"
                ],

                datasets: [{

                    label: "Revenue (E)",

                    data: [
                        120000,
                        650000,
                        2200000,
                        5500000,
                        12000000
                    ],

                    backgroundColor: [
                        "#800000",
                        "#6A0DAD",
                        "#0B1F3A",
                        "#4CAF50",
                        "#D2B48C"
                    ]
                }]
            }
        }
    );

    new Chart(
        document.getElementById("fundingChart"),
        {
            type: "pie",

            data: {

                labels: [
                    "Registration",
                    "Hosting",
                    "Transport",
                    "Marketing",
                    "Training"
                ],

                datasets: [{

                    data: [
                        15000,
                        25000,
                        35000,
                        50000,
                        25000
                    ],

                    backgroundColor: [
                        "#6A0DAD",
                        "#800000",
                        "#0B1F3A",
                        "#4CAF50",
                        "#D2B48C"
                    ]
                }]
            }
        }
    );
}

/* ===========================
   INIT
=========================== */

window.onload = function () {

    animateCounter(
        "householdsCounter",
        70000
    );

    animateCounter(
        "ruralCounter",
        70,
        "",
        "%"
    );

    animateCounter(
        "fundingCounter",
        150000,
        "E"
    );

    animateCounter(
        "waitlistCounter",
        8
    );

    loadRecommendations();

    loadFarmers();

    loadBuyers();

    loadTransport();

    loadContracts();

    loadEquipment();

    renderEncyclopedia(
        encyclopedia
    );

    loadCharts();
};