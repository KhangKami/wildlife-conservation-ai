// Khởi tạo Particles.js
particlesJS("particles-js", {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: ["#4caf50", "#a5d6a7", "#fbc02d"] },
    shape: { type: "circle" },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: false },
    move: {
      enable: true,
      speed: 1,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out",
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
      resize: true,
    },
  },
  retina_detect: true,
});

// Khởi tạo AOS
AOS.init({
  duration: 800,
  easing: "ease-in-out",
  once: true,
});

// Hiệu ứng đếm số liệu
const counters = document.querySelectorAll(".number");
const speed = 200;

const countUp = (element) => {
  if (element.dataset.counted) return;
  const target = +element.dataset.target;
  let count = 0;
  const increment = target / speed;

  const updateCounter = () => {
    count += increment;
    if (count < target) {
      element.textContent = Math.ceil(count);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
      element.dataset.counted = "true";
    }
  };
  updateCounter();
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        counters.forEach((counter) => countUp(counter));
      }
    });
  },
  { threshold: 0.5 }
);

observer.observe(document.getElementById("stats-section"));

// Hiệu ứng ripple cho button
document
  .querySelectorAll(
    ".filters button, #identifier-form button, #report-form button, .modal-content button"
  )
  .forEach((button) => {
    button.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");
      this.appendChild(ripple);

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;

      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      setTimeout(() => ripple.remove(), 600);
    });
  });

// Dữ liệu đường dây nóng
const hotlineData = [
  {
    id: "cuc",
    name: "Cục Kiểm Lâm Trung Ương",
    phone: "0986‑683‑333", // trực cháy rừng & nhận tin báo
    description:
      "Cơ quan đầu mối toàn quốc, tiếp nhận tin báo vi phạm động vật hoang dã và rừng, Phòng cháy chữa cháy.",
  },
  {
    id: "national",
    name: "Quốc Gia (ENV)",
    phone: "1800-1522",
    description:
      "Đường dây nóng quốc gia của Trung tâm Giáo dục Thiên nhiên (ENV) để báo cáo các vi phạm về động vật hoang dã.",
  },
  {
    id: "hanoi",
    name: "Hà Nội",
    phone: "024-1234-5678",
    description:
      "Liên hệ Chi cục Kiểm lâm để báo cáo vi phạm săn bắt, buôn bán động vật hoang dã.",
  },
  {
    id: "hcm",
    name: "TP. Hồ Chí Minh",
    phone: "028-9876-5432",
    description:
      "Liên hệ Chi cục Kiểm lâm TP. Hồ Chí Minh để báo cáo các hành vi vi phạm liên quan đến động vật hoang dã.",
  },
  {
    id: "hue",
    name: "Thừa Thiên Huế",
    phone: "0234-555-6666",
    description:
      "Đường dây nóng của Chi cục Kiểm lâm Thừa Thiên Huế, hỗ trợ báo cáo vi phạm tại khu vực miền Trung.",
  },
  {
    id: "quangnam",
    name: "Quảng Nam",
    phone: "0235-777-8888",
    description:
      "Liên hệ Trạm Kiểm lâm Cù Lao Chàm hoặc Chi cục Kiểm lâm Quảng Nam để báo cáo vi phạm.",
  },
  {
    id: "lamdong",
    name: "Lâm Đồng",
    phone: "0263-999-0000",
    description:
      "Liên hệ Chi cục Kiểm lâm Lâm Đồng để báo cáo các vi phạm tại khu vực Tây Nguyên.",
  },
  {
    id: "bacgiang",
    name: "Bắc Giang",
    phone: "043‑7741‑918", // đường dây nóng tỉnh
    description:
      "Hotline nhận phản ánh vi phạm bảo vệ rừng và động vật hoang dã tại Bắc Giang.",
  },
  {
    id: "langson",
    name: "Lạng Sơn",
    phone: "02053‑812‑255", // Chi cục liên hệ
    description:
      "Liên hệ Chi cục Kiểm lâm Lạng Sơn để báo cáo vi phạm săn bắt, buôn bán ĐVHD.",
  },
  {
    id: "hagiang",
    name: "Hà Giang",
    phone: "+84‑24‑8587‑2007",
    description:
      "Đường dây nóng biên giới và kiểm lâm tỉnh Hà Giang (gồm số cán bộ trực tiếp).",
  },
];

// Khai báo autoScroll ở phạm vi toàn cục
let autoScroll = null;

// Lấy dữ liệu loài từ API
let speciesData = [];

async function fetchSpeciesData() {
  try {
    const response = await fetch("/api/species");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log("Raw API Response:", data); // Kiểm tra dữ liệu thô từ API
    if (Array.isArray(data)) {
      speciesData = data;
      console.log("Processed Species Data:", speciesData); // Kiểm tra dữ liệu đã xử lý
      renderSpeciesGrid(); // Gọi render sau khi lấy dữ liệu
    } else {
      throw new Error("Dữ liệu từ API không phải là mảng.");
    }
  } catch (error) {
    console.error("Error fetching species data:", error);
    const grid = document.getElementById("species-grid");
    if (grid) {
      grid.innerHTML = `<p>Không thể tải dữ liệu loài: ${error.message}</p>`;
    }
    const description = document.getElementById("species-description");
    if (description) {
      description.textContent = "Không thể tải dữ liệu loài.";
    }
  }
}

// Gọi hàm fetch và gắn sự kiện khi trang được tải
document.addEventListener("DOMContentLoaded", () => {
  fetchSpeciesData();
  initCarousel();

  // Gắn sự kiện change cho các bộ lọc
  const filterIds = ["species-type", "iucn-status", "region"];
  filterIds.forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.addEventListener("change", filterMap);
    }
  });
});

// Xử lý bản đồ SVG
const mapObject = document.getElementById("map-object");
let selectedProvince = null;

mapObject.addEventListener("load", function () {
  const svg = mapObject.contentDocument;
  const provinces = svg.getElementsByTagName("path");

  for (let province of provinces) {
    province.style.fill = "red";
    province.style.stroke = "white";
    province.style.strokeWidth = "0.3";
    province.style.cursor = "pointer";

    province.addEventListener("click", function () {
      if (selectedProvince) {
        selectedProvince.style.fill = "red";
      }

      this.style.fill = "#fbc02d";
      selectedProvince = this;

      const provinceName = this.getAttribute("title") || "Không xác định";
      document.getElementById(
        "province-name"
      ).textContent = `Tỉnh: ${provinceName}`;
      document.getElementById("species-name").textContent = provinceName;

      const filteredSpecies = speciesData.filter((species) =>
        species.provinces.includes(provinceName)
      );

      if (filteredSpecies.length > 0) {
        const species =
          filteredSpecies[Math.floor(Math.random() * filteredSpecies.length)];
        document.getElementById("species-image").src = species.image;
        document.getElementById("species-image").style.display = "block";
        document.getElementById("species-description").innerHTML = `
        <br>
          <strong>Tên:</strong> ${species.commonname}<br>
          <strong>Tên Khoa Học:</strong> ${species.scientificname}<br>
          <strong>Tập tính:</strong> ${species.behavior}<br>
          <strong>Mô Tả:</strong> ${species.description}
        `;
      } else {
        document.getElementById("species-image").style.display = "none";
        document.getElementById("species-description").textContent =
          "Không tìm thấy động vật nào trong khu vực này.";
      }
    });
  }
});

function filterMap() {
  const speciesTypeElement = document.getElementById("species-type");
  const iucnStatusElement = document.getElementById("iucn-status");
  const regionElement = document.getElementById("region");

  if (!speciesTypeElement || !iucnStatusElement || !regionElement) {
    console.warn(
      "One or more filter elements (#species-type, #iucn-status, #region) not found"
    );
    return;
  }

  const speciesType = speciesTypeElement.value || "all";
  const iucnStatus = iucnStatusElement.value || "all";
  const region = regionElement.value || "all";

  const filteredSpecies = speciesData.filter((species) => {
    const matchesType = speciesType === "all" || species.type === speciesType;
    const matchesStatus =
      iucnStatus === "all" || species.iucnStatus === iucnStatus;
    const matchesRegion = region === "all" || species.region === region;
    return matchesType && matchesStatus && matchesRegion;
  });

  const svg = mapObject.contentDocument;
  if (!svg) {
    console.warn("SVG map not loaded");
    return;
  }

  const provinces = svg.getElementsByTagName("path");

  for (let province of provinces) {
    const provinceName = province.getAttribute("title") || "Không xác định";
    const hasSpecies = filteredSpecies.some((species) =>
      species.provinces.includes(provinceName)
    );
    province.style.fill = hasSpecies ? "red" : "gray";
  }
}

// Nhận diện loài
document
  .getElementById("identifier-form")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const imageInput = document.getElementById("species-search-image");
    const uploadedImage = document.getElementById("uploaded-image");
    const resultCard = document.getElementById("result-card");

    if (imageInput.files.length === 0) {
      alert("Vui lòng chọn một hình ảnh để nhận diện.");
      return;
    }

    const file = imageInput.files[0];
    const formData = new FormData();
    formData.append("image", file);

    // Hiển thị ảnh đã upload
    const reader = new FileReader();
    reader.onload = async function (event) {
      uploadedImage.src = event.target.result;
      uploadedImage.style.display = "block";

      // Chờ ảnh tải xong trước khi tiếp tục
      await new Promise((resolve) => {
        uploadedImage.onload = resolve;
        uploadedImage.onerror = resolve; // Xử lý lỗi tải ảnh
      });

      try {
        // Gửi ảnh đến endpoint /upload của Node.js
        const response = await fetch("/upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        if (data.error) {
          resultCard.innerHTML = `<p>Error: ${data.error}</p>`;
          resultCard.style.display = "block";
          return;
        }

        // Xử lý kết quả từ YOLOv11
        const detections = data.detections || [];
        if (detections.length === 0) {
          resultCard.innerHTML = `<p>Không tìm thấy loài nào trong ảnh.</p>`;
          resultCard.style.display = "block";
          return;
        }

        // Hiển thị kết quả nhận diện
        // Hiển thị kết quả nhận diện
        let resultHTML = "";
        detections.forEach((detection) => {
          const classId = detection.class;
          const confidence = (detection.confidence * 100).toFixed(2);
          const className = classNamesVN[classes[classId]] || "Không xác định"; // Sử dụng tên tiếng Việt
          resultHTML += `
          <h3>${className}</h3>
          <p><strong>Độ Tin Cậy:</strong> ${confidence}%</p>
        `;
        });
        resultCard.innerHTML = resultHTML;
        resultCard.style.display = "block";

        // Vẽ các hộp giới hạn lên ảnh
        drawBoundingBoxes(uploadedImage, detections);
      } catch (error) {
        console.error("Error:", error);
        resultCard.innerHTML = `<p>Error: ${error.message}</p>`;
        resultCard.style.display = "block";
      }
    };
    reader.readAsDataURL(file);
  });

// Hàm vẽ hộp giới hạn lên ảnh
function drawBoundingBoxes(imageElement, detections) {
  const canvasId = "bounding-box-canvas";
  let canvas = document.getElementById(canvasId);

  // Tạo canvas nếu chưa có
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = canvasId;
    imageElement.parentNode.style.position = "relative";
    imageElement.parentNode.appendChild(canvas);
  }

  const ctx = canvas.getContext("2d");

  // Điều chỉnh kích thước canvas theo ảnh
  const adjustCanvas = () => {
    const displayWidth = imageElement.width;
    const displayHeight = imageElement.height;
    const naturalWidth = imageElement.naturalWidth;
    const naturalHeight = imageElement.naturalHeight;

    canvas.width = displayWidth;
    canvas.height = displayHeight;
    canvas.style.width = `${displayWidth}px`;
    canvas.style.height = `${displayHeight}px`;
    canvas.style.left = `${imageElement.offsetLeft}px`;
    canvas.style.top = `${imageElement.offsetTop}px`;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Tính tỷ lệ giữa kích thước hiển thị và kích thước thực của ảnh
    const scaleX = displayWidth / naturalWidth;
    const scaleY = displayHeight / naturalHeight;

    // Vẽ các hộp giới hạn
    detections.forEach((detection) => {
      const [x1, y1, x2, y2] = detection.box;
      const classId = detection.class;
      const confidence = (detection.confidence * 100).toFixed(2);
      const className = classes[classId] || "Không xác định";

      // Chuyển đổi tọa độ từ kích thước gốc sang kích thước hiển thị
      const scaledX1 = x1 * scaleX;
      const scaledY1 = y1 * scaleY;
      const scaledX2 = x2 * scaleX;
      const scaledY2 = y2 * scaleY;

      const boxWidth = scaledX2 - scaledX1;
      const boxHeight = scaledY2 - scaledY1;

      // Vẽ hộp giới hạn
      ctx.strokeStyle = "red";
      ctx.lineWidth = 2;
      ctx.strokeRect(scaledX1, scaledY1, boxWidth, boxHeight);

      // Vẽ nhãn
      ctx.fillStyle = "red";
      ctx.font = "14px Arial";
      ctx.fillText(`${className} (${confidence}%)`, scaledX1, scaledY1 - 5);
    });
  };

  // Gọi hàm điều chỉnh canvas ngay lập tức và lắng nghe sự kiện resize
  adjustCanvas();
  window.addEventListener("resize", adjustCanvas); // Đảm bảo cập nhật khi thay đổi kích thước cửa sổ
}

// Danh sách lớp từ classes.txt
const classes = [
  "Axis_porcinus",
  "Buceros_bicornis",
  "Catopuma_temminckii",
  "Chrotogale_owstoni",
  "Copsychus_malabaricus",
  "Crocodylus_siamensis",
  "Cuon_alpinus",
  "Cuora_trifasciata",
  "Elephas_maximus",
  "Eurystomus_orientalis",
  "Helarctos_malayanus",
  "Lutra_sumatrana",
  "Macaca_leonina",
  "Manis_javanica",
  "Panthera_pardus",
  "Panthera_tigris",
  "Pseudibis_davisoni",
  "Pseudoryx_nghetinhensis",
  "Pycnonotus_jocosus",
  "Pygathrix_nemaeus",
  "Rhinopithecus_avunculus",
  "Trachypithecus_crepusculus",
  "Trachypithecus_delacouri",
  "Tragopan_temminckii",
];

const classNamesVN = {
  Axis_porcinus: "Hươu vàng",
  Buceros_bicornis: "Hồng hoàng",
  Catopuma_temminckii: "Beo lửa",
  Chrotogale_owstoni: "Cầy vằn bắc",
  Copsychus_malabaricus: "Chích chòe lửa",
  Crocodylus_siamensis: "Cá sấu nước ngọt",
  Cuon_alpinus: "Sói đỏ (Chó sói lửa)",
  Cuora_trifasciata: "Rùa hộp ba vạch",
  Elephas_maximus: "Voi châu Á",
  Eurystomus_orientalis: "Chim sả bụng xanh",
  Helarctos_malayanus: "Gấu chó",
  Lutra_sumatrana: "Rái cá lông mũi (Rái cá Sumatra)",
  Macaca_leonina: "Khỉ đuôi lợn",
  Manis_javanica: "Tê tê Java",
  Panthera_pardus: "Báo hoa mai",
  Panthera_tigris: "Hổ",
  Pseudibis_davisoni: "Cò quắm cánh xanh",
  Pseudoryx_nghetinhensis: "Sao la",
  Pycnonotus_jocosus: "Chào mào",
  Pygathrix_nemaeus: "Voọc chà vá chân đỏ",
  Rhinopithecus_avunculus: "Voọc mũi hếch",
  Trachypithecus_crepusculus: "Voọc xám",
  Trachypithecus_delacouri: "Voọc mông trắng",
  Tragopan_temminckii: "Gà lôi tía",
};

// Cơ sở dữ liệu đa dạng sinh học
function renderSpeciesGrid(searchTerm = "", filterType = "all") {
  const grid = document.getElementById("species-grid");
  if (!grid) {
    console.error("Element #species-grid not found in DOM");
    return;
  }

  grid.innerHTML = "";

  if (!speciesData || !Array.isArray(speciesData) || speciesData.length === 0) {
    grid.innerHTML = "<p>Không có dữ liệu loài để hiển thị.</p>";
    console.warn("Species data is invalid or empty:", speciesData);
    return;
  }

  const filteredSpecies = speciesData.filter((species) => {
    if (!species || typeof species !== "object") return false;
    const matchesType =
      filterType === "all" ||
      (species.type && species.type.toLowerCase() === filterType);
    const matchesSearch =
      !searchTerm ||
      (species.commonName &&
        species.commonName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (species.scientificName &&
        species.scientificName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()));
    return matchesType && matchesSearch;
  });

  if (filteredSpecies.length === 0) {
    grid.innerHTML = "<p>Không tìm thấy loài nào khớp với tìm kiếm.</p>";
    console.log(
      "No species found with filterType:",
      filterType,
      "searchTerm:",
      searchTerm
    );
    return;
  }

  // Giới hạn hiển thị 10 loài
  filteredSpecies.slice(0, 10).forEach((species, index) => {
    const card = document.createElement("div");
    card.className = "species-card";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", (index * 100).toString());
    card.innerHTML = `
      <img src="${species.image || "/images/default.png"}" alt="${
      species.commonName
    }">
      <h3>${species.commonname || "Không có tên"}</h3>
      <p><strong>Tên Khoa Học:</strong> ${species.scientificname || "N/A"}</p>
      <p><strong>Tập Tính:</strong> ${species.behavior || "N/A"}</p>
      <p><strong>Sinh Cảnh:</strong> ${species.habitat || "N/A"}</p>
      <p><strong>Vai Trò Sinh Thái:</strong> ${species.role || "N/A"}</p>
    `;
    // Thêm sự kiện hover
    card.addEventListener("mouseenter", () => {
      if (autoScroll) {
        clearInterval(autoScroll);
        autoScroll = null;
      }
    });
    card.addEventListener("mouseleave", () => {
      updateCarousel(); // Khởi động lại carousel
    });
    grid.appendChild(card);
  });

  // Cập nhật carousel sau khi render grid
  updateCarousel();
}

// Gọi hàm fetch và gắn sự kiện khi trang được tải
document.addEventListener("DOMContentLoaded", () => {
  fetchSpeciesData();

  // Thêm sự kiện cho bộ lọc (nếu có trong giao diện)
  const filterTypeElement = document.getElementById("species-type"); // Thêm ID bộ lọc nếu có
  if (filterTypeElement) {
    filterTypeElement.addEventListener("change", (e) => {
      renderSpeciesGrid(
        document.getElementById("search-bar").value,
        e.target.value
      );
    });
  }

  // Xử lý tìm kiếm
  const searchBar = document.getElementById("search-bar");
  if (searchBar) {
    searchBar.addEventListener("input", function (e) {
      const filterType = filterTypeElement ? filterTypeElement.value : "all";
      renderSpeciesGrid(e.target.value, filterType);
    });
  }
});

// Giữ nguyên hàm updateCarousel
function updateCarousel() {
  const grid = document.getElementById("species-grid");
  const card = document.querySelector(".species-card");
  if (!grid || !card) {
    if (autoScroll) {
      clearInterval(autoScroll);
      autoScroll = null;
    }
    return;
  }

  const cardWidth = card.offsetWidth + 24; // 24 = gap hai bên

  if (autoScroll) {
    clearInterval(autoScroll);
    autoScroll = null;
  }

  autoScroll = setInterval(() => {
    if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth) {
      grid.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      grid.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  }, 2000);
}

document.getElementById("search-bar").addEventListener("input", function (e) {
  renderSpeciesGrid(e.target.value);
});

// Báo cáo vi phạm
document.getElementById("report-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const description = document.getElementById("report-description").value;
  const location = document.getElementById("report-location").value;
  const anonymous = document.getElementById("anonymous").checked;

  const report = {
    description,
    location,
    anonymous,
    image: document.getElementById("report-image").files[0]?.name || "Không có",
    timestamp: new Date().toISOString(),
  };
  console.log("Báo cáo đã gửi:", report);

  document.getElementById("report-modal").style.display = "flex";
  this.reset();
});

function closeReportModal() {
  document.getElementById("report-modal").style.display = "none";
}

// Tra cứu đường dây nóng
document
  .getElementById("hotline-province")
  .addEventListener("change", function (e) {
    const selectedId = e.target.value;
    const resultDiv = document.getElementById("hotline-result");
    const selectedHotline = hotlineData.find(
      (hotline) => hotline.id === selectedId
    );

    if (selectedHotline) {
      resultDiv.innerHTML = `
      <p><strong>${selectedHotline.name}</strong></p>
      <p><strong>Số Điện Thoại:</strong> ${selectedHotline.phone}</p>
      <p>${selectedHotline.description}</p>
    `;
    } else {
      resultDiv.innerHTML =
        "<p>Vui lòng chọn khu vực để xem thông tin đường dây nóng.</p>";
    }
  });

// Hiệu ứng cuộn cho nav
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 0) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// Toggle menu responsive
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Vẽ biểu đồ động vật nguy cấp (2019-2024)
const ctx = document.getElementById("endangered-chart").getContext("2d");
const endangeredChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: ["2020", "2021", "2022", "2023", "2024"],
    datasets: [
      {
        label: "Số loài nguy cấp",
        data: [460, 480, 500, 520, 477],
        borderColor: "var(--primary-green)",
        backgroundColor: "rgba(46, 125, 50, 0.2)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "var(--accent-yellow)",
        pointBorderColor: "var(--primary-green)",
        pointHoverBackgroundColor: "var(--accent-yellow)",
        pointHoverBorderColor: "var(--earth-brown)",
      },
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Số Loài Nguy Cấp",
          color: "var(--earth-brown)",
        },
        ticks: {
          color: "var(--earth-brown)",
        },
      },
      x: {
        title: {
          display: true,
          text: "Năm",
          color: "var(--earth-brown)",
        },
        ticks: {
          color: "var(--earth-brown)",
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: "var(--earth-brown)",
        },
      },
    },
    animation: {
      duration: 2000,
      easing: "easeInOutQuart",
    },
  },
});

// Hiệu ứng đếm số cho các thẻ danh mục
const categoryCounters = document.querySelectorAll(".category-card .count");
const categoryObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        categoryCounters.forEach((counter) => {
          if (counter.dataset.counted) return;
          const target = +counter.dataset.target;
          let count = 0;
          const increment = target / 50;

          const updateCounter = () => {
            count += increment;
            if (count < target) {
              counter.textContent = Math.ceil(count);
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target;
              counter.dataset.counted = "true";
            }
          };
          updateCounter();
        });
      }
    });
  },
  { threshold: 0.5 }
);

categoryObserver.observe(document.getElementById("endangered-stats-section"));

// Cuộn của carousel
function initCarousel() {
  const wrapper = document.querySelector(".carousel-wrapper");
  const items = wrapper.querySelectorAll(".carousel-item");
  const prev = wrapper.querySelector(".prev");
  const next = wrapper.querySelector(".next");
  const count = items.length;
  const step = 360 / count;
  let offset = 0;

  function update() {
    wrapper.style.setProperty("--offset", offset + "deg");
    const raw = -offset / step;
    const idx = ((Math.round(raw) % count) + count) % count;
    items.forEach((el, i) => el.classList.toggle("center", i === idx));
  }

  prev.addEventListener("click", () => {
    offset += step;
    update();
  });
  next.addEventListener("click", () => {
    offset -= step;
    update();
  });

  update();
}
