/**
 * PCvault Product Data
 * =====================
 * High-performance PC components sourced directly from Chinese suppliers.
 * Specializing in DDR5 RAM but offering a full range of PC parts.
 */

// Map categories to display names and slugs
const categoryMap = {
  "RAM": { slug: "ram", display: "DDR5 & DDR4 Memory", emoji: "💾" },
  "SSD": { slug: "ssd", display: "NVMe & SATA SSDs", emoji: "💽" },
  "GPU": { slug: "gpu", display: "Graphics Cards", emoji: "🎮" },
  "Motherboard": { slug: "motherboard", display: "Motherboards", emoji: "🔌" },
  "Cooling": { slug: "cooling", display: "CPU Cooling", emoji: "❄️" },
  "PSU": { slug: "psu", display: "Power Supplies", emoji: "⚡" }
};

// Product descriptions from the content writer
const descriptionContent = {
  "pc-001": "The KingBank DDR5 6000MHz kit delivers the sweet spot of DDR5 performance — tight CL36 timings at a frequency that maximizes both gaming FPS and productivity throughput. Powered by hand-selected ICs, this 32GB (2×16GB) dual-channel kit is plug-and-play on any modern AM5 or Intel platform. Upgrade from DDR4 and see immediate gains in 1% lows and multi-tasking. At our price, it's the most cost-effective DDR5 entry point on the market.",
  "pc-002": "The KingBank Sharp Blade DDR5 6400MHz kit pushes into enthusiast territory with CL32 low-latency timings and aggressive XMP/EXPO profiles. The sharp-edged aluminum heat spreaders aren't just for looks — they dissipate heat efficiently during extended gaming sessions or all-core benchmarks. 32GB capacity ensures you'll never hit a memory wall, whether you're editing 4K video or running the latest UE5 titles at max settings.",
  "pc-003": "The Netac NV7000 is a PCIe 4.0 NVMe SSD that competes with the premium brands at half the price. With sequential reads exceeding 7400MB/s and a 2TB capacity, this drive is purpose-built for DirectStorage-ready games and massive creative project files. The graphene heat spreader keeps thermals in check during sustained writes. For builders who need flagship-level speed without the flagship-level price tag, the NV7000 delivers.",
  "pc-004": "The Fanxiang S880 delivers PCIe 4.0 performance that rivals drives costing twice as much. Featuring a high-end controller and 3D NAND flash, this 2TB SSD achieves sequential reads well over 7000MB/s — more than enough for instant game loads and snappy workstation workflows. The slim M.2 2280 form factor fits any modern motherboard, and the included thermal label helps manage heat in tight builds.",
  "pc-005": "The Maxsun MS-Terminator B760M is a DDR5 motherboard built for builders who demand PCIe 5.0 readiness without the premium of a Z-series chipset. With dual M.2 slots (one Gen5), WiFi 6, and a robust 12+2 phase VRM, this mATX board handles everything from an i5-13600K to an i7-14700K with ease. The all-black PCB and subtle silver heatsinks give it a clean, professional look that fits any build aesthetic.",
  "pc-006": "The Maxsun MS-Challenger B760M is the value-optimized DDR5 motherboard for mid-range builders. It pairs perfectly with an i5-13400F or Ryzen 5 7600, offering solid VRM cooling, DDR5 compatibility, and PCIe 4.0 support across the board. Dual M.2 slots, USB 3.2 Gen2, and 2.5Gb Ethernet give you modern connectivity without extras you'd never use.",
  "pc-007": "The Soyo Classic B760M is the no-nonsense DDR5 motherboard for budget-conscious builders who still want modern platform features. It supports 12th/13th/14th Gen Intel CPUs and DDR5 memory out of the box, with a clean layout that makes building easy. Ideal for budget gaming rigs and office workstations alike.",
  "pc-008": "The Yeston RTX 4060 Sakura brings a refreshing aesthetic to the GPU market without compromising on gaming performance. Featuring 8GB of GDDR6 memory with Ada Lovelace architecture, this card delivers buttery-smooth 1080p and capable 1440p gaming with DLSS 3 frame generation. The custom dual-fan cooler runs quiet under load, and the unique Sakura design adds personality to any build.",
  "pc-009": "The Peladn RTX 4060 Ti is a powerhouse 1080p/1440p GPU that punches well above its price class. With 8GB of GDDR6X memory, DLSS 3, and the efficiency of Ada Lovelace, this card runs cool and draws minimal power while delivering high refresh rate gaming. For esports titles, the 4060 Ti easily pushes past 144fps at max settings.",
  "pc-010": "The Thermalright Peerless Assassin 120 SE is widely considered the best value air cooler on the market — and we agree. Its dual-tower, dual-fan design handles CPUs up to 245W TDP, keeping even an i9-13900K in check during all-core workloads. Silent, effective, and legendary for a reason.",
  "pc-011": "The Thermalright Frozen Prism 360 AIO delivers liquid cooling performance that rivals premium brands at a mid-range price point. The 360mm radiator with three high-static-pressure fans handles anything from a Ryzen 9 to an i9-14900K with headroom to spare. The water block features a sleek mirror finish with ARGB lighting.",
  "pc-012": "The KingSpec 1TB SATA III SSD is the perfect storage companion for game libraries, media collections, or as a secondary drive. While NVMe handles your OS and primary applications, this 2.5-inch SATA drive offers massive capacity at the lowest cost per gigabyte. Sequential reads up to 550MB/s keep load times snappy.",
  "pc-013": "The Netac 32GB DDR4 3200MHz kit is the go-to memory upgrade for AM4 and LGA1700 builders who want maximum value. With tight timings and aluminum heat spreaders, this kit delivers rock-solid stability for daily use and gaming. Pair this with a Ryzen 5 5600 or i5-12400F for a build that handles any modern title.",
  "pc-014": "The JGINYUE B760i ITX motherboard opens the door to high-performance Small Form Factor builds without the usual ITX tax. Despite its compact Mini-ITX footprint, this board packs DDR5 support, WiFi connectivity, dual M.2 slots, and a respectable VRM setup capable of handling an i7-13700.",
  "pc-015": "The Aigo DarkFlash C6 3-in-1 fan set brings vibrant RGB lighting and strong airflow to any build at a price that's hard to beat. Each fan features nine blades with hydraulic bearings rated for 40,000+ hours, keeping your case cool for years. The daisy-chain design simplifies cable management.",
  "pc-016": "The Segotep GM750W is a fully modular 80+ Gold power supply built for reliability and clean build aesthetics. With 750W of stable power on the +12V rail and Japanese capacitors rated for 105°C operation, this PSU handles mid-to-high-end builds with confidence. The 120mm silent fan keeps your build whisper-quiet.",
  "pc-017": "The DeepCool AK400 Digital brings a unique trick to the air cooler market — a real-time digital status screen on top of the heatsink that shows CPU temperature or load percentage. Beneath the screen, it's a 220W TDP-class single-tower cooler that handles mid-range CPUs with ease.",
  "pc-018": "The Movepeed 2TB PCIe 4.0 SSD pushes right up against the Gen4 interface limits with sequential reads of 7450MB/s and writes exceeding 6500MB/s. This puts it in the same performance tier as top-tier drives from Samsung and WD — at a fraction of the price.",
  "pc-019": "The Asgard Valkyrie DDR5 6000MHz kit is as beautiful as it is fast. Featuring high-binned Hynix ICs — the gold standard for DDR5 overclocking — this 32GB kit offers aggressive timings and headroom for manual tuning. The Valkyrie-themed heat spreader with customizable RGB makes it a centerpiece in any build.",
  "pc-020": "The Gloway DDR5 6000MHz 32GB kit is the straightforward upgrade for builders moving to DDR5 for the first time. With stable XMP/EXPO profiles at 6000MHz, this kit gives you the full DDR5 experience — higher bandwidth, lower power consumption, and on-die ECC for stability."
};

const rawProducts = [
  {
    "id": "pc-001",
    "name": "KingBank KJXS DDR5 6000MHz 32GB (2x16GB) Desktop Memory CL36",
    "category": "RAM",
    "wholesale_price": 78.0,
    "retail_price": 129.99,
    "supplier": "AliExpress - KingBank Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-kingbank-ddr5.html?SearchText=kingbank+ddr5+32gb+6000mhz",
    "shipping_days": "7-12",
    "description": "High-performance DDR5 RAM with 6000MHz speed and CL36 latency. Features Hynix chips for stability and overclocking potential.",
    "sustainability": "Optimized power efficiency with DDR5 PMIC technology reducing voltage to 1.35V.",
    "image_url": "https://ae01.alicdn.com/kf/S7e0f8f8b9e4a4e8e8e8e8e8e8e8e8e8eP/KingBank-DDR5-6000MHz-32GB.jpg",
    "rating": 4.7,
    "reviews": 312,
    "badge": "Bestseller",
    "features": ["6000MHz DDR5 speed with CL36 latency", "32GB (2x16GB) dual-channel kit", "Hand-selected Hynix ICs", "XMP 3.0 & EXPO ready", "Aluminum heat spreaders", "1.35V low-voltage operation"],
    "specs": { "Speed": "6000MHz", "Timing": "CL36-36-36-76", "Capacity": "32GB (2x16GB)", "Voltage": "1.35V", "Compatibility": "AM5 & Intel 12th/13th/14th Gen", "Die": "Hynix" },
    "weight": 120, "material": "Aluminum, PCB"
  },
  {
    "id": "pc-002",
    "name": "KingBank SoarBlade KRRB DDR5 6400MHz 32GB (2x16GB) CL32 RGB",
    "category": "RAM",
    "wholesale_price": 85.0,
    "retail_price": 139.99,
    "supplier": "AliExpress - KingBank Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-kingbank-ddr5.html?SearchText=kingbank+soarblade+ddr5+6400",
    "shipping_days": "7-12",
    "description": "Premium SoarBlade series DDR5 RAM with RGB lighting running at 6400MHz. Low latency CL32 with Hynix A-Die for extreme performance.",
    "sustainability": "Low voltage operation at 1.4V for reduced energy consumption.",
    "image_url": "https://ae01.alicdn.com/kf/S8f8f8f8b9e4a4e8e8e8e8e8e8e8e8e8eP/KingBank-SoarBlade-DDR5-RGB.jpg",
    "rating": 4.8,
    "reviews": 245,
    "badge": "Bestseller",
    "features": ["6400MHz DDR5 with CL32 ultra-low latency", "Hynix A-Die for overclocking headroom", "Customizable RGB lighting", "Sharp-edged aluminum heat spreaders", "XMP 3.0 & EXPO support", "Dual-channel 32GB kit"],
    "specs": { "Speed": "6400MHz", "Timing": "CL32-38-38-80", "Capacity": "32GB (2x16GB)", "Voltage": "1.4V", "RGB": "Addressable", "Die": "Hynix A-Die" },
    "weight": 130, "material": "Aluminum, PCB"
  },
  {
    "id": "pc-003",
    "name": "Netac NV7000 PCIe 4.0 NVMe SSD 2TB",
    "category": "SSD",
    "wholesale_price": 95.0,
    "retail_price": 159.99,
    "supplier": "AliExpress - Netac Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-netac-nv7000.html?SearchText=netac+nv7000+2tb",
    "shipping_days": "5-10",
    "description": "Blazing fast Gen4 x4 NVMe SSD with speeds up to 7200MB/s. Includes an aluminum heatsink for thermal management. Ideal for gaming and content creation.",
    "sustainability": "High endurance TBW rating for long-term reliability, reducing e-waste from drive replacements.",
    "image_url": "https://ae01.alicdn.com/kf/S9f9f9f8b9e4a4e8e8e8e8e8e8e8e8e8eP/Netac-NV7000-SSD.jpg",
    "rating": 4.6,
    "reviews": 189,
    "badge": null,
    "features": ["PCIe 4.0 x4 NVMe — up to 7200MB/s reads", "2TB capacity for massive game libraries", "Graphene heat spreader included", "DirectStorage ready", "5-year TBW endurance rating", "M.2 2280 form factor"],
    "specs": { "Interface": "PCIe 4.0 x4 NVMe", "Read": "7200MB/s", "Write": "6500MB/s", "Capacity": "2TB", "Form Factor": "M.2 2280", "Endurance": "1200 TBW" },
    "weight": 10, "material": "Graphene, PCB"
  },
  {
    "id": "pc-004",
    "name": "Fanxiang S880 PCIe 4.0 NVMe SSD 2TB",
    "category": "SSD",
    "wholesale_price": 90.0,
    "retail_price": 149.99,
    "supplier": "AliExpress - Fanxiang Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-fanxiang-s880.html?SearchText=fanxiang+s880+2tb",
    "shipping_days": "5-10",
    "description": "Reliable PCIe 4.0 SSD using high-quality TLC NAND. Offers speeds up to 7300MB/s. Perfect for gaming and content creation with excellent value.",
    "sustainability": "Energy-efficient controller reduces heat and power draw, extending laptop battery life.",
    "image_url": "https://ae01.alicdn.com/kf/H6d1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Fanxiang-S880-SSD.jpg",
    "rating": 4.5,
    "reviews": 134,
    "badge": null,
    "features": ["PCIe 4.0 x4 — up to 7300MB/s reads", "2TB capacity with TLC NAND", "Advanced controller for consistent performance", "Thermal label included", "DirectStorage compatible", "5-year warranty"],
    "specs": { "Interface": "PCIe 4.0 x4 NVMe", "Read": "7300MB/s", "Write": "6200MB/s", "Capacity": "2TB", "Form Factor": "M.2 2280", "NAND": "3D TLC" },
    "weight": 10, "material": "PCB, NAND"
  },
  {
    "id": "pc-005",
    "name": "Maxsun MS-Terminator B760M D5 Motherboard",
    "category": "Motherboard",
    "wholesale_price": 110.0,
    "retail_price": 179.99,
    "supplier": "AliExpress - Maxsun Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-maxsun-b760m.html?SearchText=maxsun+terminator+b760m+ddr5",
    "shipping_days": "7-14",
    "description": "Feature-rich B760M motherboard supporting Intel 12th/13th/14th Gen CPUs and DDR5 memory. Robust VRM design with 8+1+1 power phases for stable power delivery.",
    "sustainability": "RoHS compliant materials and high-efficiency power phases reduce energy waste.",
    "image_url": "https://ae01.alicdn.com/kf/H5d1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Maxsun-B760M-Terminator.jpg",
    "rating": 4.4,
    "reviews": 87,
    "badge": "Verified Source",
    "features": ["Intel LGA1700 — supports 12th/13th/14th Gen", "DDR5 dual-channel support", "12+2 phase VRM design", "PCIe 5.0 x16 slot", "Dual M.2 NVMe slots (1x Gen5)", "WiFi 6 + 2.5Gb Ethernet"],
    "specs": { "Socket": "LGA1700", "Chipset": "Intel B760", "Memory": "DDR5 (2 slots)", "VRM": "12+2 phases", "M.2": "Dual (1x Gen5, 1x Gen4)", "Form Factor": "mATX" },
    "weight": 600, "material": "PCB, Aluminum Heatsinks"
  },
  {
    "id": "pc-006",
    "name": "Maxsun MS-Challenger B760M D5 Motherboard",
    "category": "Motherboard",
    "wholesale_price": 95.0,
    "retail_price": 159.99,
    "supplier": "AliExpress - Maxsun Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-maxsun-b760m-challenger.html?SearchText=maxsun+challenger+b760m+ddr5",
    "shipping_days": "7-14",
    "description": "Budget-friendly DDR5 motherboard for Intel platforms. Dual M.2 slots and essential connectivity for modern PC builds. Great entry point for DDR5 adoption.",
    "sustainability": "Minimalist packaging design to reduce waste and lower shipping carbon footprint.",
    "image_url": "https://ae01.alicdn.com/kf/H4d1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Maxsun-B760M-Challenger.jpg",
    "rating": 4.3,
    "reviews": 112,
    "badge": null,
    "features": ["Intel LGA1700 platform", "DDR5 memory support", "8 phase VRM with heatsinks", "Dual M.2 NVMe slots", "2.5Gb Ethernet", "USB 3.2 Gen2 Type-C"],
    "specs": { "Socket": "LGA1700", "Chipset": "Intel B760", "Memory": "DDR5 (2 slots)", "VRM": "8 phases", "M.2": "Dual Gen4", "Form Factor": "mATX" },
    "weight": 550, "material": "PCB"
  },
  {
    "id": "pc-007",
    "name": "Soyo Classic B760M D5 Motherboard",
    "category": "Motherboard",
    "wholesale_price": 85.0,
    "retail_price": 139.99,
    "supplier": "AliExpress - Soyo Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-soyo-b760m.html?SearchText=soyo+b760m+ddr5",
    "shipping_days": "10-15",
    "description": "Traditional reliability meets modern DDR5 support. A solid foundation for mid-range gaming PCs with great value and stable performance.",
    "sustainability": "Long-life Japanese capacitors for extended motherboard lifespan.",
    "image_url": "https://ae01.alicdn.com/kf/H3d1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Soyo-B760M.jpg",
    "rating": 4.2,
    "reviews": 68,
    "badge": null,
    "features": ["Intel LGA1700 support", "DDR5 dual-channel", "Solid VRM with quality capacitors", "M.2 Gen4 slot", "Gigabit Ethernet", "Clean layout for easy building"],
    "specs": { "Socket": "LGA1700", "Chipset": "Intel B760", "Memory": "DDR5 (2 slots)", "M.2": "1x Gen4", "Ethernet": "1Gb", "Form Factor": "mATX" },
    "weight": 500, "material": "PCB"
  },
  {
    "id": "pc-008",
    "name": "Yeston RTX 4060 Sakura GPU 8GB GDDR6",
    "category": "GPU",
    "wholesale_price": 285.0,
    "retail_price": 399.99,
    "supplier": "AliExpress - Yeston Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-yeston-rtx-4060-sakura.html?SearchText=yeston+rtx+4060+sakura",
    "shipping_days": "7-12",
    "description": "Unique Sakura-themed graphics card with a white and pink aesthetic. Features high-performance triple-fan cooling and Ray Tracing support.",
    "sustainability": "Triple fan design enables better thermal efficiency at lower RPMs, reducing noise and power.",
    "image_url": "https://ae01.alicdn.com/kf/H2d1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Yeston-RTX-4060-Sakura.jpg",
    "rating": 4.6,
    "reviews": 95,
    "badge": "Limited Stock",
    "features": ["NVIDIA Ada Lovelace architecture", "8GB GDDR6 memory", "DLSS 3 frame generation", "Ray Tracing cores", "Custom Sakura-themed design", "Triple-fan cooling"],
    "specs": { "GPU": "RTX 4060", "VRAM": "8GB GDDR6", "Architecture": "Ada Lovelace", "DLSS": "3.0", "TGP": "115W", "Cooling": "Triple fan" },
    "weight": 850, "material": "PCB, Aluminum Heatsink"
  },
  {
    "id": "pc-009",
    "name": "Peladn RTX 4060 Ti 8GB Desktop Graphics Card",
    "category": "GPU",
    "wholesale_price": 340.0,
    "retail_price": 479.99,
    "supplier": "AliExpress - Peladn Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-peladn-rtx-4060-ti.html?SearchText=peladn+rtx+4060+ti",
    "shipping_days": "7-12",
    "description": "Powerful mid-range GPU for 1440p gaming. Efficient dual-fan cooling and low power consumption for the performance provided.",
    "sustainability": "Low TGP of 160W for better energy efficiency than previous-gen equivalents.",
    "image_url": "https://ae01.alicdn.com/kf/H1d1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Peladn-RTX-4060-Ti.jpg",
    "rating": 4.5,
    "reviews": 73,
    "badge": "Verified Source",
    "features": ["NVIDIA Ada Lovelace architecture", "8GB GDDR6X memory", "DLSS 3 with frame generation", "Dual-fan efficient cooling", "Metallic backplate", "1440p gaming optimized"],
    "specs": { "GPU": "RTX 4060 Ti", "VRAM": "8GB GDDR6X", "Architecture": "Ada Lovelace", "DLSS": "3.0", "TGP": "160W", "Cooling": "Dual fan" },
    "weight": 750, "material": "PCB, Aluminum Heatsink"
  },
  {
    "id": "pc-010",
    "name": "Thermalright Peerless Assassin 120 SE CPU Air Cooler",
    "category": "Cooling",
    "wholesale_price": 32.0,
    "retail_price": 54.99,
    "supplier": "AliExpress - Thermalright Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-thermalright-peerless-assassin.html?SearchText=thermalright+peerless+assassin+120+se",
    "shipping_days": "5-10",
    "description": "Award-winning dual-tower air cooler with 6 heat pipes and 120mm fans. Provides massive cooling performance (250W TDP) at an unbeatable price point.",
    "sustainability": "Pure copper and aluminum construction, fully recyclable at end of life.",
    "image_url": "https://ae01.alicdn.com/kf/H0d1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Thermalright-PA120-SE.jpg",
    "rating": 4.9,
    "reviews": 456,
    "badge": "Bestseller",
    "features": ["Dual tower design with 6 heat pipes", "250W TDP cooling capacity", "Two 120mm PWM fans", "Nickel-plated copper base", "Compatible with LGA1700 & AM5", "3000+ units sold"],
    "specs": { "TDP": "250W", "Fans": "2x 120mm PWM", "Heat Pipes": "6x 6mm", "Socket": "LGA1700/1200, AM5/AM4", "Height": "155mm", "Noise": "≤25.6 dBA" },
    "weight": 750, "material": "Aluminum, Copper, Nickel"
  },
  {
    "id": "pc-011",
    "name": "Thermalright Frozen Prism 360 AIO Liquid Cooler",
    "category": "Cooling",
    "wholesale_price": 55.0,
    "retail_price": 99.99,
    "supplier": "AliExpress - Thermalright Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-thermalright-frozen-prism.html?SearchText=thermalright+frozen+prism+360",
    "shipping_days": "7-14",
    "description": "High-performance 360mm AIO liquid cooler with ARGB fans. Excellent thermal capacity for high-end CPUs including Intel i9 and AMD Ryzen 9 series.",
    "sustainability": "Long-life ceramic pump and durable EPDM tubing to prevent leaks and premature replacement.",
    "image_url": "https://ae01.alicdn.com/kf/Ha1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Thermalright-Frozen-Prism-360.jpg",
    "rating": 4.7,
    "reviews": 134,
    "badge": null,
    "features": ["360mm radiator with 3 ARGB fans", "Ceramic pump for long life", "Handles highest TDP CPUs", "Mirror-finish water block", "Sleeved tubing for clean builds", "LGA1700 & AM5 compatible"],
    "specs": { "Radiator": "360mm", "TDP": "350W+", "Fans": "3x 120mm ARGB PWM", "Pump": "Ceramic bearing", "Socket": "LGA1700/1200, AM5/AM4", "Tubing": "EPDM sleeved" },
    "weight": 1200, "material": "Aluminum, Copper, Rubber"
  },
  {
    "id": "pc-012",
    "name": "KingSpec 1TB SATA III 2.5 inch SSD",
    "category": "SSD",
    "wholesale_price": 45.0,
    "retail_price": 79.99,
    "supplier": "AliExpress - KingSpec Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-kingspec-1tb-sata.html?SearchText=kingspec+1tb+sata+ssd",
    "shipping_days": "5-10",
    "description": "Reliable SATA SSD for budget builds or mass storage. Dramatically improves system responsiveness over traditional HDDs.",
    "sustainability": "Lower power consumption than mechanical drives, extending laptop battery life significantly.",
    "image_url": "https://ae01.alicdn.com/kf/Hb1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/KingSpec-SSD.jpg",
    "rating": 4.4,
    "reviews": 267,
    "badge": null,
    "features": ["1TB capacity", "SATA III 6Gb/s interface", "550MB/s sequential reads", "DRAM cache for consistent performance", "2.5-inch form factor", "Perfect for game libraries"],
    "specs": { "Interface": "SATA III 6Gb/s", "Read": "550MB/s", "Write": "500MB/s", "Capacity": "1TB", "Form Factor": "2.5 inch", "NAND": "3D TLC" },
    "weight": 50, "material": "PCB, Aluminum Case"
  },
  {
    "id": "pc-013",
    "name": "Netac 32GB (2x16GB) DDR4 3200MHz RAM Kit",
    "category": "RAM",
    "wholesale_price": 55.0,
    "retail_price": 99.99,
    "supplier": "AliExpress - Netac Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-netac-ddr4-3200.html?SearchText=netac+ddr4+3200+32gb",
    "shipping_days": "7-12",
    "description": "Stable and compatible DDR4 memory kit for older platforms or budget builds. Features aluminum heat spreaders for thermal management.",
    "sustainability": "End-of-life recycling program participation reduces electronic waste impact.",
    "image_url": "https://ae01.alicdn.com/kf/Hc1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Netac-DDR4-32GB.jpg",
    "rating": 4.5,
    "reviews": 198,
    "badge": "Verified Source",
    "features": ["32GB (2x16GB) DDR4 dual-channel", "3200MHz speed", "Aluminum heat spreaders", "XMP 2.0 ready", "Intel & AMD compatible", "Lifetime warranty"],
    "specs": { "Speed": "3200MHz", "Timing": "CL16-18-18-38", "Capacity": "32GB (2x16GB)", "Voltage": "1.35V", "Form Factor": "DIMM", "XMP": "2.0" },
    "weight": 100, "material": "Aluminum, PCB"
  },
  {
    "id": "pc-014",
    "name": "JGINYUE B760i ITX Motherboard DDR5",
    "category": "Motherboard",
    "wholesale_price": 105.0,
    "retail_price": 169.99,
    "supplier": "AliExpress - JGINYUE Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-jginyue-b760i.html?SearchText=jginyue+b760i+itx+ddr5",
    "shipping_days": "10-15",
    "description": "Compact ITX motherboard with DDR5 support and WiFi. Perfect for Small Form Factor (SFF) enthusiast builds.",
    "sustainability": "Space-saving design reduces material use in both motherboard and chassis manufacturing.",
    "image_url": "https://ae01.alicdn.com/kf/Hd1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/JGINYUE-B760i-ITX.jpg",
    "rating": 4.3,
    "reviews": 47,
    "badge": null,
    "features": ["Mini-ITX form factor", "DDR5 memory support", "WiFi + Bluetooth onboard", "Dual M.2 NVMe slots", "Intel LGA1700", "7 phase VRM"],
    "specs": { "Socket": "LGA1700", "Chipset": "Intel B760", "Memory": "DDR5 (2 slots)", "Form Factor": "Mini-ITX", "M.2": "Dual", "WiFi": "Built-in" },
    "weight": 400, "material": "PCB"
  },
  {
    "id": "pc-015",
    "name": "DarkFlash C6 3-in-1 RGB Case Fan Set 120mm",
    "category": "Cooling",
    "wholesale_price": 15.0,
    "retail_price": 34.99,
    "supplier": "AliExpress - DarkFlash Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-darkflash-c6.html?SearchText=darkflash+c6+rgb+fan",
    "shipping_days": "7-12",
    "description": "Set of 3 RGB case fans with high airflow and low noise. Easy to chain and control for a vibrant build.",
    "sustainability": "Hydraulic bearing technology for 40,000+ hours of operation, reducing replacement frequency.",
    "image_url": "https://ae01.alicdn.com/kf/He1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/DarkFlash-C6-RGB-Fans.jpg",
    "rating": 4.3,
    "reviews": 156,
    "badge": null,
    "features": ["3x 120mm RGB fans", "Hydraulic bearing — 40,000hr lifespan", "Daisy-chain design", "High airflow optimized", "Low noise operation", "Includes controller"],
    "specs": { "Size": "120mm x 3", "Speed": "1200 RPM", "Airflow": "45 CFM", "Noise": "≤28 dBA", "Bearing": "Hydraulic", "RGB": "Addressable" },
    "weight": 350, "material": "Plastic, PCB"
  },
  {
    "id": "pc-016",
    "name": "Segotep GM750W 80+ Gold Fully Modular PSU",
    "category": "PSU",
    "wholesale_price": 65.0,
    "retail_price": 119.99,
    "supplier": "AliExpress - Segotep Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-segotep-gm750w.html?SearchText=segotep+gm750w+gold",
    "shipping_days": "7-14",
    "description": "Fully modular 750W power supply with 80 Plus Gold efficiency. High-quality Japanese capacitors for reliability.",
    "sustainability": "80+ Gold efficiency (87-90%) reduces wasted electricity as heat.",
    "image_url": "https://ae01.alicdn.com/kf/Hf1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Segotep-GM750W-PSU.jpg",
    "rating": 4.6,
    "reviews": 89,
    "badge": "Verified Source",
    "features": ["750W 80+ Gold certified", "Fully modular cables", "Japanese 105°C capacitors", "120mm silent fan", "DC-DC converter design", "+12V single rail 62A"],
    "specs": { "Wattage": "750W", "Efficiency": "80+ Gold", "Modular": "Fully modular", "Capacitors": "Japanese 105°C", "Fan": "120mm silent", "Protection": "OVP/UVP/SCP/OPP" },
    "weight": 1800, "material": "Steel, Aluminum"
  },
  {
    "id": "pc-017",
    "name": "DeepCool AK400 Digital CPU Air Cooler",
    "category": "Cooling",
    "wholesale_price": 35.0,
    "retail_price": 69.99,
    "supplier": "AliExpress - DeepCool Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-deepcool-ak400.html?SearchText=deepcool+ak400+digital",
    "shipping_days": "5-10",
    "description": "Stylish air cooler with a real-time CPU temperature status screen on top. Single tower design fits most builds easily. 220W TDP cooling capacity.",
    "sustainability": "Efficient 220W TDP support with minimal material footprint compared to liquid cooling alternatives.",
    "image_url": "https://ae01.alicdn.com/kf/Hg1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/DeepCool-AK400-Digital.jpg",
    "rating": 4.7,
    "reviews": 112,
    "badge": "New",
    "features": ["Real-time digital temp display", "220W TDP cooling capacity", "4 direct-contact heat pipes", "120mm PWM fan", "Single tower design", "LGA1700 & AM5 ready"],
    "specs": { "TDP": "220W", "Fans": "1x 120mm PWM", "Heat Pipes": "4x 6mm", "Socket": "LGA1700/1200, AM5/AM4", "Display": "Digital temp screen", "Noise": "≤29 dBA" },
    "weight": 520, "material": "Aluminum, Copper"
  },
  {
    "id": "pc-018",
    "name": "Movepeed 2TB PCIe 4.0 NVMe SSD 7450MB/s",
    "category": "SSD",
    "wholesale_price": 98.0,
    "retail_price": 165.99,
    "supplier": "AliExpress - Movepeed Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-movepeed-2tb-nvme.html?SearchText=movepeed+2tb+pcie+4.0",
    "shipping_days": "5-10",
    "description": "One of the fastest PCIe 4.0 SSDs on the market. Uses the latest controllers to reach the limits of the Gen4 interface at 7450MB/s sequential reads.",
    "sustainability": "High-density NAND chips reduce the physical size of storage components, requiring less PCB material.",
    "image_url": "https://ae01.alicdn.com/kf/Hh1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Movepeed-2TB-SSD.jpg",
    "rating": 4.6,
    "reviews": 78,
    "badge": "Bestseller",
    "features": ["7450MB/s sequential reads", "2TB capacity", "PCIe 4.0 x4 interface", "Graphene heat spreader", "Tier-1 NAND flash", "5-year warranty"],
    "specs": { "Interface": "PCIe 4.0 x4 NVMe", "Read": "7450MB/s", "Write": "6500MB/s", "Capacity": "2TB", "Form Factor": "M.2 2280", "Controller": "SM2268XT" },
    "weight": 10, "material": "Graphene, PCB"
  },
  {
    "id": "pc-019",
    "name": "Asgard Valkyrie DDR5 6000MHz 32GB (2x16GB) RGB",
    "category": "RAM",
    "wholesale_price": 82.0,
    "retail_price": 135.99,
    "supplier": "AliExpress - Asgard Official Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-asgard-valkyrie-ddr5.html?SearchText=asgard+valkyrie+ddr5+6000",
    "shipping_days": "7-12",
    "description": "Beautifully designed Valkyrie series DDR5 memory with premium RGB lighting. High-performance Hynix chips for excellent stability.",
    "sustainability": "Precision manufacturing process reduces industrial waste during production.",
    "image_url": "https://ae01.alicdn.com/kf/Hi1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Asgard-Valkyrie-DDR5.jpg",
    "rating": 4.7,
    "reviews": 142,
    "badge": null,
    "features": ["6000MHz DDR5 speed", "32GB (2x16GB) dual-channel", "High-binned Hynix ICs", "Customizable RGB lighting", "Valkyrie-themed design", "XMP 3.0 & EXPO ready"],
    "specs": { "Speed": "6000MHz", "Timing": "CL30-36-36-76", "Capacity": "32GB (2x16GB)", "RGB": "Addressable", "Die": "Hynix", "Voltage": "1.4V" },
    "weight": 120, "material": "Aluminum, PCB"
  },
  {
    "id": "pc-020",
    "name": "Gloway DDR5 6000MHz 32GB (2x16GB) RAM Kit",
    "category": "RAM",
    "wholesale_price": 79.0,
    "retail_price": 125.99,
    "supplier": "AliExpress - Gloway Store",
    "supplier_product_url": "https://www.aliexpress.com/w/wholesale-gloway-ddr5-6000.html?SearchText=gloway+ddr5+6000+32gb",
    "shipping_days": "7-12",
    "description": "Solid DDR5 performance with a focus on stability and compatibility. Great value for builders moving to the latest DDR5 platform without breaking the bank.",
    "sustainability": "Recyclable aluminum heatsinks and lead-free assembly process.",
    "image_url": "https://ae01.alicdn.com/kf/Hj1e4e1a1e4e4e4e8e8e8e8e8e8e8e8eP/Gloway-DDR5-32GB.jpg",
    "rating": 4.4,
    "reviews": 93,
    "badge": null,
    "features": ["6000MHz DDR5 speed", "32GB (2x16GB) dual-channel", "CL36 stable timings", "Aluminum heat spreaders", "XMP 3.0 & EXPO ready", "On-die ECC support"],
    "specs": { "Speed": "6000MHz", "Timing": "CL36-36-36-76", "Capacity": "32GB (2x16GB)", "Voltage": "1.35V", "Die": "Hynix", "ECC": "On-die" },
    "weight": 110, "material": "Aluminum, PCB"
  }
];

// Build the final products array with enriched data
const products = rawProducts.map(p => {
  const cat = categoryMap[p.category] || { slug: "other", display: p.category, emoji: "⚙️" };
  const features = p.features || [
    `Ships in ${p.shipping_days} days`,
    `Wholesale pricing from ${p.supplier}`,
    "Tested & verified"
  ];

  return {
    id: p.id,
    name: p.name,
    category: cat.slug,
    categoryDisplay: cat.display,
    price: p.retail_price,
    wholesale_price: p.wholesale_price,
    supplier: p.supplier,
    product_url: p.supplier_product_url,
    shipping_days: p.shipping_days,
    rating: p.rating,
    reviewCount: p.reviews,
    image_url: p.image_url,
    badge: p.badge || null,
    description: p.description,
    fullDescription: descriptionContent[p.id] || p.description,
    sustainability: p.sustainability,
    features: features,
    specs: p.specs || {},
    inStock: true,
    weight: p.weight || 200,
    material: p.material || "Various"
  };
});

/**
 * Helper functions
 */
function getCategories() {
  const cats = new Set();
  products.forEach(p => cats.add(p.category));
  return Array.from(cats);
}

function getCategoryDisplay(category) {
  const names = {
    ram: "DDR5 & DDR4 Memory",
    ssd: "NVMe & SATA SSDs",
    gpu: "Graphics Cards",
    motherboard: "Motherboards",
    cooling: "CPU Cooling",
    psu: "Power Supplies"
  };
  return names[category] || category;
}

function getCategoryEmoji(category) {
  const emojis = {
    ram: "💾",
    ssd: "💽",
    gpu: "🎮",
    motherboard: "🔌",
    cooling: "❄️",
    psu: "⚡"
  };
  return emojis[category] || "⚙️";
}

function getProductsByCategory(category) {
  if (!category || category === 'all') return products;
  return products.filter(p => p.category === category);
}

function getProductById(id) {
  return products.find(p => p.id === id);
}

function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.categoryDisplay.toLowerCase().includes(q) ||
    p.specs && Object.values(p.specs).some(v => String(v).toLowerCase().includes(q))
  );
}