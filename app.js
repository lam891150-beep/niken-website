/* Niken – cửa hàng mô phỏng. Toàn bộ dữ liệu nằm trong file này. */
(function () {
  "use strict";

  /* ---------- Dữ liệu ---------- */
  const CATS = {
    running: { name: "Chạy bộ", blurb: "Đệm êm cho mọi cự ly" },
    lifestyle: { name: "Lifestyle", blurb: "Đi học, đi chơi, đi cả ngày" },
    basketball: { name: "Bóng rổ", blurb: "Bám sân, bật cao" },
    jordan: { name: "Jordan", blurb: "Huyền thoại từ 1985" }
  };

  const SIZES = ["38", "38.5", "39", "40", "40.5", "41", "42", "42.5", "43", "44", "44.5", "45"];

  // c(tên màu, thân, điểm nhấn, đế giữa, đế ngoài, nền ảnh)
  const c = (name, upper, accent, sole, out, bg) => ({ name, upper, accent, sole, out, bg });

  const PRODUCTS = [
    {
      id: "pegasus-41", name: "Nike Pegasus 41", cat: "running", style: "run", price: 3519000, isNew: true,
      colors: [c("Trắng/Volt", "#f4f5f0", "#d7f542", "#ffffff", "#20242c", "#e3e8ff"), c("Xanh cobalt", "#2340e0", "#0f1733", "#f4f5f0", "#0f1733", "#e9eefc"), c("Đen/Cam", "#22252c", "#ff6b2c", "#f4f5f0", "#22252c", "#ffe6d9")],
      soldOut: ["38", "45"],
      desc: "Đôi giày chạy hằng ngày quen thuộc, nay có đệm ReactX nhẹ và nảy hơn. Hợp cho cả buổi chạy 5 km buổi sáng lẫn bài chạy dài cuối tuần.",
      specs: ["Đệm ReactX toàn bàn chân", "Hai túi khí Zoom Air ở mũi và gót", "Thân lưới thoáng khí", "Trọng lượng khoảng 280 g (size 42)"]
    },
    {
      id: "air-force-1-07", name: "Nike Air Force 1 '07", cat: "lifestyle", style: "low", price: 2929000, isNew: true,
      colors: [c("Trắng toàn bộ", "#f8f8f5", "#ecece6", "#ffffff", "#e6e6df", "#e8ebf3"), c("Trắng/Xanh", "#f8f8f5", "#2340e0", "#ffffff", "#2340e0", "#e3e8ff"), c("Đen toàn bộ", "#1e2026", "#2b2e36", "#23262d", "#15171c", "#dde1ea")],
      soldOut: ["44.5"],
      desc: "Mẫu giày bóng rổ năm 1982 đã thành đôi giày đi phố được mặc nhiều nhất. Da trơn, đế dày, phối được với gần như mọi bộ đồ.",
      specs: ["Thân da thật", "Đế Air ẩn trong đế giữa", "Đế ngoài cao su vân tròn", "Lỗ thoáng khí ở mũi giày"]
    },
    {
      id: "air-max-90", name: "Nike Air Max 90", cat: "lifestyle", style: "low", air: true, price: 3829000, isNew: true,
      colors: [c("Trắng/Đỏ", "#f4f4f0", "#e0303a", "#ffffff", "#2a2d34", "#ffe6e6"), c("Xám/Volt", "#c9ced8", "#d7f542", "#f4f5f0", "#3a3f4a", "#eef2e0"), c("Đen/Xám", "#24272e", "#8d94a6", "#f4f5f0", "#24272e", "#dde1ea")],
      soldOut: ["38", "38.5"],
      desc: "Túi khí Max Air nhìn thấy được ở gót, đường may chắc và phần đế waffle đặc trưng. Một đôi giày của thập niên 90 vẫn rất hợp hôm nay.",
      specs: ["Túi khí Max Air nhìn thấy ở gót", "Thân da và lưới", "Đế waffle cao su", "Cổ giày có đệm"]
    },
    {
      id: "dunk-low-retro", name: "Nike Dunk Low Retro", cat: "lifestyle", style: "low", price: 2929000,
      colors: [c("Panda đen trắng", "#f6f6f2", "#1f2228", "#ffffff", "#1f2228", "#e8ebf3"), c("Xanh lá/Trắng", "#f6f6f2", "#1f8a4c", "#ffffff", "#1f8a4c", "#e9f6c4"), c("Xanh navy", "#f6f6f2", "#1d2f6f", "#ffffff", "#1d2f6f", "#e3e8ff")],
      soldOut: ["40", "42"],
      desc: "Ra đời cho sân bóng rổ đại học, nay là đôi giày được săn nhiều nhất trên phố. Phối màu hai tông rõ ràng, da mềm, đế bằng.",
      specs: ["Thân da phủ", "Đế giữa đệm foam", "Đế ngoài cao su có vân xoay", "Cổ thấp có đệm"]
    },
    {
      id: "vomero-18", name: "Nike Vomero 18", cat: "running", style: "run", price: 4109000, sale: 3290000,
      colors: [c("Xám nhạt/Hồng", "#dfe2e8", "#ff7aa8", "#ffffff", "#5b6172", "#fde7ef"), c("Đen/Trắng", "#20232a", "#f4f5f0", "#f4f5f0", "#20232a", "#dde1ea")],
      soldOut: ["39", "44"],
      desc: "Đệm dày nhất trong dòng chạy hằng ngày. Dành cho người muốn chân nhẹ nhõm sau những buổi chạy dài và chậm.",
      specs: ["Hai lớp đệm ZoomX và ReactX", "Đế giữa cao 46 mm ở gót", "Thân lưới kỹ thuật", "Phù hợp chạy đường dài"]
    },
    {
      id: "invincible-3", name: "Nike Invincible 3", cat: "running", style: "run", price: 5279000, sale: 3990000,
      colors: [c("Trắng/Xanh ngọc", "#f2f4f3", "#19b5a8", "#ffffff", "#2b3036", "#dcf3ef"), c("Đen/Volt", "#1c1f25", "#d7f542", "#2a2e36", "#d7f542", "#eef2e0")],
      soldOut: ["38", "38.5", "45"],
      desc: "Lớp đệm ZoomX dày giúp mỗi bước tiếp đất mềm hơn. Đôi giày dành cho ngày phục hồi và những ai cần bảo vệ khớp gối.",
      specs: ["Đệm ZoomX toàn bàn chân", "Đế rộng, vững", "Thân Flyknit ôm chân", "Gót có đệm dày"]
    },
    {
      id: "air-jordan-1-low", name: "Air Jordan 1 Low", cat: "jordan", style: "low", price: 3519000, isNew: true,
      colors: [c("Trắng/Đỏ", "#f6f6f2", "#c8102e", "#ffffff", "#c8102e", "#ffe6e6"), c("Trắng/Xanh dương", "#f6f6f2", "#3a7bd5", "#ffffff", "#3a7bd5", "#e3e8ff"), c("Đen/Xám", "#f6f6f2", "#2a2d34", "#ffffff", "#8d94a6", "#dde1ea")],
      soldOut: ["44"],
      desc: "Dáng thấp của mẫu Jordan đầu tiên. Da phủ nhiều mảng màu, đế Air ẩn và cảm giác quen thuộc từ năm 1985.",
      specs: ["Thân da thật và da tổng hợp", "Đế Air ẩn ở gót", "Đế ngoài cao su", "Cổ thấp dễ phối đồ"]
    },
    {
      id: "air-jordan-1-mid", name: "Air Jordan 1 Mid", cat: "jordan", style: "high", price: 3829000,
      colors: [c("Đen/Đỏ", "#f6f6f2", "#c8102e", "#ffffff", "#1f2228", "#ffe6e6"), c("Trắng/Xám khói", "#f6f6f2", "#7d8496", "#ffffff", "#7d8496", "#e8ebf3")],
      soldOut: ["38", "41"],
      desc: "Cổ cao vừa phải, ôm cổ chân hơn bản Low. Phối màu kinh điển dành cho người thích nét cổ điển của bóng rổ.",
      specs: ["Cổ cao vừa", "Thân da phủ", "Đế Air ẩn", "Đế ngoài cao su vân tròn"]
    },
    {
      id: "gt-cut-3", name: "Nike G.T. Cut 3", cat: "basketball", style: "low", price: 5279000, isNew: true,
      colors: [c("Xanh cobalt/Volt", "#2340e0", "#d7f542", "#f4f5f0", "#d7f542", "#e9eefc"), c("Trắng/Cam", "#f4f5f0", "#ff6b2c", "#ffffff", "#ff6b2c", "#ffe6d9")],
      soldOut: ["38", "38.5", "39"],
      desc: "Thiết kế cho những pha đổi hướng nhanh. Đế thấp sát sân, đệm ZoomX phản hồi tốt khi bật nhảy.",
      specs: ["Đệm ZoomX", "Đế ngoài cao su bám sân trong nhà", "Thân lưới nhẹ", "Cổ thấp linh hoạt"]
    },
    {
      id: "lebron-xxii", name: "Nike LeBron XXII", cat: "basketball", style: "high", air: true, price: 5869000, sale: 4690000,
      colors: [c("Tím/Vàng", "#4b2a8c", "#f5c518", "#f4f5f0", "#f5c518", "#ece4fb"), c("Đen/Trắng", "#20232a", "#f4f5f0", "#f4f5f0", "#20232a", "#dde1ea")],
      soldOut: ["38", "40.5"],
      desc: "Giày bóng rổ cổ cao, đệm Air Zoom lớn ở mũi và gót. Dành cho cầu thủ to khỏe cần độ vững và đàn hồi.",
      specs: ["Túi khí Air Zoom lớn", "Cổ cao bảo vệ cổ chân", "Khung đế chống lật", "Đế ngoài vân xương cá"]
    },
    {
      id: "killshot-2", name: "Nike Killshot 2", cat: "lifestyle", style: "low", price: 2649000,
      colors: [c("Trắng/Navy", "#f6f6f2", "#1d2f6f", "#efe6cf", "#c79b5a", "#e8ebf3"), c("Kem/Xanh lá", "#f3eee2", "#1f6b45", "#efe6cf", "#c79b5a", "#e9f6c4")],
      soldOut: ["45"],
      desc: "Lấy cảm hứng từ giày tennis, thân da mảnh và đế cao su màu mật ong. Gọn, sạch, hợp với quần âu lẫn quần jean.",
      specs: ["Thân da và da lộn", "Đế cao su màu mật ong", "Dáng thon gọn", "Lót đệm êm"]
    },
    {
      id: "zoom-fly-6", name: "Nike Zoom Fly 6", cat: "running", style: "run", price: 4699000,
      colors: [c("Trắng/Đỏ cam", "#f4f5f0", "#ff4b2b", "#ffffff", "#ff4b2b", "#ffe6d9"), c("Xanh cobalt", "#2340e0", "#f4f5f0", "#f4f5f0", "#0f1733", "#e9eefc")],
      soldOut: ["38.5", "43"],
      desc: "Tấm sợi carbon nằm trong đệm ZoomX giúp đẩy bước chạy về phía trước. Đôi giày tập tốc độ trước ngày thi đấu.",
      specs: ["Tấm carbon toàn chiều dài", "Đệm ZoomX", "Thân lưới mỏng", "Phù hợp tập tempo và thi đấu"]
    }
  ];

  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

  /* ---------- Tiện ích ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const money = n => n.toLocaleString("vi-VN") + "₫";
  const priceOf = p => p.sale || p.price;
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const FREE_SHIP = 1500000;
  const SHIP_FEE = 30000;

  /* ---------- Hình giày vẽ bằng SVG ---------- */
  const SHAPES = {
    low: {
      upper: "M52 150 C44 128 44 104 58 88 C66 80 80 80 96 88 C108 94 118 96 128 90 C140 74 152 60 170 54 C180 51 188 56 192 66 C232 78 288 88 332 100 C362 110 376 128 376 150 Z",
      collar: "M58 88 C66 80 80 80 96 88 C108 94 118 96 128 90 C122 101 104 105 88 101 C74 98 64 95 58 88 Z",
      tongue: "M128 90 C140 74 152 60 170 54 C180 51 188 56 192 66 C176 72 160 82 146 96 Z",
      heel: "M52 150 C44 128 44 104 58 88 C72 98 84 120 86 150 Z",
      eyestay: "M132 98 C146 84 166 72 190 68 C222 80 250 92 264 100 C242 106 216 100 198 90 C178 84 158 94 144 108 Z",
      tab: "M51 100 C46 88 49 78 58 80 L63 94 Z",
      laces: [[154, 84], [176, 80], [198, 84], [220, 90], [242, 96]]
    },
    high: {
      upper: "M52 150 C40 120 40 82 50 56 C58 46 76 44 94 50 C110 56 122 58 132 54 C146 50 160 46 172 50 C184 54 190 60 194 68 C232 78 288 88 332 100 C362 110 376 128 376 150 Z",
      collar: "M50 56 C58 46 76 44 94 50 C110 56 122 58 132 54 C126 66 106 70 88 66 C72 63 58 64 50 56 Z",
      tongue: "M132 54 C140 42 152 34 164 33 C176 33 188 48 194 68 C176 72 160 80 146 90 Z",
      heel: "M52 150 C40 120 40 82 50 56 C66 70 82 110 86 150 Z",
      eyestay: "M134 76 C148 62 168 54 192 62 C224 78 250 92 264 100 C242 106 216 100 198 88 C178 78 156 82 142 96 Z",
      tab: "M49 66 C43 56 46 44 55 46 L60 60 Z",
      laces: [[152, 70], [172, 70], [194, 78], [218, 88], [242, 96]],
      strap: "M84 70 C110 62 130 64 146 74 L140 88 C124 80 104 80 86 86 Z"
    },
    run: {
      upper: "M54 146 C46 126 46 104 60 90 C68 82 82 82 98 90 C110 96 120 98 130 92 C142 76 154 62 172 56 C182 53 190 58 194 68 C234 80 290 90 334 102 C362 112 376 128 376 148 Z",
      collar: "M60 90 C68 82 82 82 98 90 C110 96 120 98 130 92 C124 103 106 107 90 103 C76 100 66 97 60 90 Z",
      tongue: "M130 92 C142 76 154 62 172 56 C182 53 190 58 194 68 C178 74 162 84 148 98 Z",
      heel: "M54 146 C46 126 46 104 60 90 C74 100 86 122 88 146 Z",
      eyestay: "M134 100 C148 86 168 74 192 70 C224 82 252 94 266 102 C244 108 218 102 200 92 C180 86 160 96 146 110 Z",
      tab: "M53 102 C48 90 51 80 60 82 L65 96 Z",
      laces: [[156, 86], [178, 82], [200, 86], [222, 92], [244, 98]]
    }
  };

  const MIDSOLE = {
    flat: "M40 146 L376 146 C388 150 390 168 380 176 C300 180 140 180 52 178 C38 176 34 154 40 146 Z",
    run: "M36 132 C120 138 240 142 330 142 C362 142 386 148 390 160 C392 170 386 176 376 178 C300 181 140 181 50 179 C30 176 26 146 36 132 Z"
  };

  function shoeSVG(p, colorIdx = 0, opts = {}) {
    const col = p.colors[colorIdx] || p.colors[0];
    const s = SHAPES[p.style] || SHAPES.low;
    const mid = p.style === "run" ? MIDSOLE.run : MIDSOLE.flat;
    const flip = opts.flip ? ' transform="translate(420 0) scale(-1 1)"' : "";
    const vb = opts.viewBox || "10 20 400 180";
    const laces = s.laces.map(([x, y]) =>
      `<path d="M${x - 6} ${y - 7} L${x + 6} ${y + 5}" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>` +
      `<circle cx="${x - 7}" cy="${y + 4}" r="2" fill="rgba(0,0,0,.35)"/>`
    ).join("");
    const perf = [[316, 120], [328, 126], [340, 132], [322, 132], [334, 138], [346, 142], [310, 132]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="rgba(0,0,0,.18)"/>`).join("");
    const air = p.air ? `<rect x="70" y="153" width="74" height="16" rx="8" fill="rgba(255,255,255,.6)" stroke="rgba(0,0,0,.22)" stroke-width="1.5"/><path d="M84 156 v10 M98 156 v10 M112 156 v10 M126 156 v10" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>` : "";
    const strap = s.strap ? `<path d="${s.strap}" fill="${col.accent}"/>` : "";
    return `<svg class="shoe" viewBox="${vb}" role="img" aria-label="${esc(p.name)}, màu ${esc(col.name)}" xmlns="http://www.w3.org/2000/svg">
      <g${flip}>
        <ellipse cx="210" cy="192" rx="170" ry="8" fill="rgba(15,23,51,.14)"/>
        <path d="${s.upper}" fill="${col.upper}" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>
        <path d="M300 106 C336 114 366 126 372 150 L292 150 C292 134 294 118 300 106 Z" fill="rgba(0,0,0,.07)"/>
        ${perf}
        <path d="M90 136 C150 124 236 122 298 134" fill="none" stroke="rgba(0,0,0,.14)" stroke-width="1.6" stroke-dasharray="3 4"/>
        <path d="${s.heel}" fill="${col.accent}"/>
        <path d="${s.collar}" fill="#1b1d22"/>
        <path d="${s.tongue}" fill="${col.upper}" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>
        <path d="${s.tongue}" fill="rgba(255,255,255,.18)"/>
        ${strap}
        <path d="${s.eyestay}" fill="${col.accent}"/>
        ${laces}
        <path d="${s.tab}" fill="${col.accent}" stroke="rgba(0,0,0,.2)" stroke-width="1"/>
        <path d="${mid}" fill="${col.sole}" stroke="rgba(0,0,0,.16)" stroke-width="1.5"/>
        <path d="M48 166 C150 170 262 168 380 162" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="2"/>
        ${air}
        <path d="M52 178 C140 181 300 181 380 176 C385 182 381 189 372 190 L60 191 C51 190 47 184 52 178 Z" fill="${col.out}"/>
      </g>
    </svg>`;
  }

  /* ---------- Giỏ hàng ---------- */
  const CART_KEY = "niken-cart-v1";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(l => byId[l.id]);

  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* bỏ qua */ }
    renderCartCount();
    renderDrawer();
  }
  const cartQty = () => cart.reduce((n, l) => n + l.qty, 0);
  const cartSubtotal = () => cart.reduce((n, l) => n + priceOf(byId[l.id]) * l.qty, 0);

  function addToCart(id, color, size) {
    const found = cart.find(l => l.id === id && l.color === color && l.size === size);
    if (found) found.qty = Math.min(found.qty + 1, 9);
    else cart.push({ id, color, size, qty: 1 });
    saveCart();
  }

  function renderCartCount() {
    const el = $("#cart-count");
    const n = cartQty();
    el.textContent = n;
    el.hidden = n === 0;
    $("#cart-open").setAttribute("aria-label", n ? `Mở giỏ hàng, ${n} sản phẩm` : "Mở giỏ hàng");
  }

  function shipMeter(sub) {
    if (sub >= FREE_SHIP) return `<div class="ship-meter"><strong>Đơn của bạn được miễn phí giao hàng.</strong><div class="bar"><i style="width:100%"></i></div></div>`;
    const pct = Math.round(sub / FREE_SHIP * 100);
    return `<div class="ship-meter">Mua thêm <strong>${money(FREE_SHIP - sub)}</strong> để được miễn phí giao hàng.<div class="bar"><i style="width:${pct}%"></i></div></div>`;
  }

  function renderDrawer() {
    const body = $("#drawer-body");
    const foot = $("#drawer-foot");
    if (!cart.length) {
      body.innerHTML = `<div class="drawer-empty"><h3 class="display" style="font-size:24px">Giỏ hàng đang trống</h3><p>Chọn một đôi giày bạn thích rồi bấm "Thêm vào giỏ".</p><a href="#/shop" class="btn" data-close-cart>Xem tất cả giày</a></div>`;
      foot.innerHTML = "";
      return;
    }
    body.innerHTML = cart.map((l, i) => {
      const p = byId[l.id];
      const col = p.colors[l.color] || p.colors[0];
      return `<div class="line-item">
        <a href="#/p/${p.id}?c=${l.color}" class="line-thumb" style="background:${col.bg}" data-close-cart>${shoeSVG(p, l.color)}</a>
        <div>
          <div class="line-name">${esc(p.name)}</div>
          <div class="line-meta">${esc(col.name)}, size ${l.size}</div>
          <div class="line-row">
            <div class="qty" role="group" aria-label="Số lượng">
              <button data-qty="${i}" data-d="-1" aria-label="Giảm số lượng">−</button>
              <span>${l.qty}</span>
              <button data-qty="${i}" data-d="1" aria-label="Tăng số lượng">+</button>
            </div>
            <strong>${money(priceOf(p) * l.qty)}</strong>
          </div>
          <button class="link-btn" data-remove="${i}" style="margin-top:8px">Xoá</button>
        </div>
      </div>`;
    }).join("");
    const sub = cartSubtotal();
    foot.innerHTML = `${shipMeter(sub)}
      <div class="sum-row total"><span>Tạm tính</span><span>${money(sub)}</span></div>
      <a href="#/checkout" class="btn btn-block" data-close-cart>Thanh toán</a>`;
  }

  /* ---------- Ngăn kéo giỏ hàng ---------- */
  const drawer = $("#cart-drawer");
  const backdrop = $("#drawer-backdrop");
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    renderDrawer();
    backdrop.hidden = false;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#cart-close").focus(), 50);
  }
  function closeCart() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  $("#cart-open").addEventListener("click", openCart);
  $("#cart-close").addEventListener("click", closeCart);
  backdrop.addEventListener("click", closeCart);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) closeCart(); });
  drawer.addEventListener("click", e => {
    const q = e.target.closest("[data-qty]");
    const r = e.target.closest("[data-remove]");
    if (q) {
      const l = cart[+q.dataset.qty];
      l.qty += +q.dataset.d;
      if (l.qty < 1) cart.splice(+q.dataset.qty, 1);
      if (l.qty > 9) l.qty = 9;
      saveCart();
    } else if (r) {
      cart.splice(+r.dataset.remove, 1);
      saveCart();
      toast("Đã xoá khỏi giỏ hàng");
    } else if (e.target.closest("[data-close-cart]")) {
      closeCart();
    }
  });

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ---------- Thẻ sản phẩm ---------- */
  function card(p) {
    const col = p.colors[0];
    const badge = p.sale ? `<span class="badge badge-sale">-${Math.round((1 - p.sale / p.price) * 100)}%</span>` : p.isNew ? `<span class="badge">Mới về</span>` : "";
    const price = p.sale
      ? `<span class="now-sale">${money(p.sale)}</span><del>${money(p.price)}</del>`
      : `<span>${money(p.price)}</span>`;
    return `<a class="card" href="#/p/${p.id}">
      <div class="card-media" style="background:${col.bg}">${badge}${shoeSVG(p, 0)}</div>
      <div class="card-body">
        <div class="card-cat">${CATS[p.cat].name}, ${p.colors.length} màu</div>
        <div class="card-name">${esc(p.name)}</div>
        <div class="price">${price}</div>
        <div class="swatches" aria-hidden="true">${p.colors.map(x => `<span style="background:linear-gradient(135deg, ${x.upper} 50%, ${x.accent} 50%)"></span>`).join("")}</div>
      </div>
    </a>`;
  }

  /* ---------- Trang chủ ---------- */
  function pageHome() {
    const hero = byId["pegasus-41"];
    const fresh = PRODUCTS.filter(p => p.isNew).slice(0, 4);
    const onSale = PRODUCTS.filter(p => p.sale);
    const catShoe = { running: ["zoom-fly-6", 0], lifestyle: ["air-force-1-07", 1], basketball: ["gt-cut-3", 1], jordan: ["air-jordan-1-low", 0] };
    return `
    <section class="hero on-cobalt">
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <h1 class="hero-title display">Chạy nhanh hơn hôm qua.</h1>
          <p>Pegasus 41 vừa về cửa hàng: đệm ReactX nhẹ và nảy hơn, đủ êm cho buổi chạy 5 km lẫn bài chạy dài cuối tuần.</p>
          <div class="hero-actions">
            <a href="#/p/pegasus-41" class="btn btn-light">Mua Pegasus 41</a>
            <a href="#/shop" class="btn btn-ghost">Xem tất cả giày</a>
          </div>
        </div>
        <div class="hero-shoe">
          ${shoeSVG(hero, 0)}
          <div class="hero-tag">Nike Pegasus 41<strong>${money(hero.price)}</strong></div>
        </div>
      </div>
      <div class="hero-track" aria-hidden="true"></div>
    </section>

    <section class="section wrap">
      <div class="section-head">
        <h2 class="section-title display">Mua theo môn chơi</h2>
      </div>
      <div class="cats">
        ${Object.entries(CATS).map(([k, v]) => {
          const [pid, ci] = catShoe[k];
          return `<a class="cat" href="#/shop?cat=${k}">
            <div><h3 class="cat-name display">${v.name}</h3><p class="cat-count">${v.blurb}, ${PRODUCTS.filter(p => p.cat === k).length} mẫu</p></div>
            ${shoeSVG(byId[pid], ci)}
          </a>`;
        }).join("")}
      </div>
    </section>

    <section class="section wrap" style="padding-top:0">
      <div class="section-head">
        <h2 class="section-title display">Mới về tuần này</h2>
        <a href="#/shop">Xem tất cả ${PRODUCTS.length} mẫu</a>
      </div>
      <div class="grid">${fresh.map(card).join("")}</div>
    </section>

    <section class="band">
      <div class="wrap band-inner">
        <div>
          <h2 class="band-title display">Đặt online, thử tại cửa hàng.</h2>
          <p style="margin-top:18px">Chọn giày trên web, đến Niken 12 Lê Lợi để thử size. Không vừa thì đổi ngay tại chỗ, không mất thêm phí.</p>
          <a href="#/page/ship" class="btn btn-light">Xem chính sách đổi trả</a>
        </div>
        <div class="perks">
          <div class="perk"><h3>Giao trong 2 giờ</h3><p>Nội thành TP. HCM, đặt trước 17:00.</p></div>
          <div class="perk"><h3>Đổi size 30 ngày</h3><p>Giữ hộp và tem, đổi bao nhiêu lần cũng được.</p></div>
          <div class="perk"><h3>Hàng chính hãng</h3><p>Mỗi đôi đều có hoá đơn và mã kiểm tra.</p></div>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="section-head">
        <h2 class="section-title display">Đang giảm giá</h2>
        <a href="#/shop?sale=1">Xem tất cả</a>
      </div>
      <div class="grid">${onSale.map(card).join("")}${PRODUCTS.filter(p => !p.sale && !p.isNew).slice(0, 4 - onSale.length).map(card).join("")}</div>
    </section>`;
  }

  /* ---------- Trang danh sách ---------- */
  const PRICE_RANGES = [
    { id: "all", label: "Tất cả mức giá", test: () => true },
    { id: "u3", label: "Dưới 3 triệu", test: v => v < 3000000 },
    { id: "3-4", label: "3 – 4 triệu", test: v => v >= 3000000 && v <= 4000000 },
    { id: "o4", label: "Trên 4 triệu", test: v => v > 4000000 }
  ];

  function pageShop(params) {
    const st = {
      cat: params.get("cat") || "all",
      sale: params.get("sale") === "1",
      q: (params.get("q") || "").trim(),
      size: params.get("size") || "",
      price: params.get("price") || "all",
      sort: params.get("sort") || "featured"
    };
    const range = PRICE_RANGES.find(r => r.id === st.price) || PRICE_RANGES[0];
    let list = PRODUCTS.filter(p =>
      (st.cat === "all" || p.cat === st.cat) &&
      (!st.sale || p.sale) &&
      (!st.q || p.name.toLowerCase().includes(st.q.toLowerCase())) &&
      (!st.size || !p.soldOut.includes(st.size)) &&
      range.test(priceOf(p))
    );
    if (st.sort === "asc") list.sort((a, b) => priceOf(a) - priceOf(b));
    if (st.sort === "desc") list.sort((a, b) => priceOf(b) - priceOf(a));
    if (st.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    const title = st.q ? `Kết quả cho “${esc(st.q)}”` : st.sale ? "Đang giảm giá" : st.cat !== "all" ? `Giày ${CATS[st.cat].name.toLowerCase()}` : "Tất cả giày";
    const link = changes => {
      const p = new URLSearchParams(params);
      Object.entries(changes).forEach(([k, v]) => (v === "" || v === "all" || v === false) ? p.delete(k) : p.set(k, v === true ? "1" : v));
      const s = p.toString();
      return "#/shop" + (s ? "?" + s : "");
    };
    const results = list.length
      ? `<div class="grid">${list.map(card).join("")}</div>`
      : `<div class="empty"><h2 class="display">Không có mẫu nào khớp</h2><p>Thử bỏ bớt bộ lọc, hoặc chọn size khác.</p><a class="btn" href="#/shop">Xoá tất cả bộ lọc</a></div>`;

    return `
    <div class="wrap page-head">
      <nav class="crumbs" aria-label="Đường dẫn"><a href="#/">Trang chủ</a> / <span>${title}</span></nav>
      <h1 class="page-title display">${title}</h1>
    </div>
    <div class="wrap shop">
      <aside class="filters" id="filters" aria-label="Bộ lọc">
        <div class="filter-group">
          <h3>Môn chơi</h3>
          ${[["all", "Tất cả"], ...Object.entries(CATS).map(([k, v]) => [k, v.name])].map(([k, n]) =>
            `<label><input type="radio" name="cat" value="${k}" ${st.cat === k ? "checked" : ""} data-href="${link({ cat: k })}"> ${n}</label>`).join("")}
        </div>
        <div class="filter-group">
          <h3>Size còn hàng</h3>
          <div class="size-chips">${SIZES.map(s => `<button type="button" aria-pressed="${st.size === s}" data-href="${link({ size: st.size === s ? "" : s })}">${s}</button>`).join("")}</div>
        </div>
        <div class="filter-group">
          <h3>Mức giá</h3>
          ${PRICE_RANGES.map(r => `<label><input type="radio" name="price" value="${r.id}" ${st.price === r.id ? "checked" : ""} data-href="${link({ price: r.id })}"> ${r.label}</label>`).join("")}
        </div>
        <div class="filter-group">
          <label><input type="checkbox" ${st.sale ? "checked" : ""} data-href="${link({ sale: !st.sale })}"> Chỉ hiện giày đang giảm giá</label>
        </div>
      </aside>
      <div>
        <div class="shop-bar">
          <button class="btn btn-ghost filter-toggle" id="filter-toggle" aria-expanded="false" aria-controls="filters">Bộ lọc</button>
          <p>${list.length} mẫu giày</p>
          <label class="sr-only" for="sort">Sắp xếp</label>
          <select class="select" id="sort">
            ${[["featured", "Nổi bật"], ["asc", "Giá thấp đến cao"], ["desc", "Giá cao đến thấp"], ["name", "Tên A đến Z"]].map(([v, n]) => `<option value="${v}" ${st.sort === v ? "selected" : ""}>${n}</option>`).join("")}
          </select>
        </div>
        ${results}
      </div>
    </div>`;
  }

  function bindShop(params) {
    $("#main").addEventListener("change", onShopChange);
    function onShopChange(e) {
      const t = e.target;
      if (t.id === "sort") {
        const p = new URLSearchParams(params);
        t.value === "featured" ? p.delete("sort") : p.set("sort", t.value);
        location.hash = "#/shop" + (p.toString() ? "?" + p : "");
      } else if (t.dataset.href) {
        location.hash = t.dataset.href;
      }
    }
    $("#main").addEventListener("click", e => {
      const b = e.target.closest(".size-chips button");
      if (b) location.hash = b.dataset.href;
      const ft = e.target.closest("#filter-toggle");
      if (ft) {
        const f = $("#filters");
        const open = f.classList.toggle("open");
        ft.setAttribute("aria-expanded", open);
      }
    });
  }

  /* ---------- Trang sản phẩm ---------- */
  function pageProduct(id, params) {
    const p = byId[id];
    if (!p) return pageNotFound();
    const ci = Math.min(+params.get("c") || 0, p.colors.length - 1);
    const col = p.colors[ci];
    const shots = [
      { label: "Bên ngoài", opts: {} },
      { label: "Bên trong", opts: { flip: true } },
      { label: "Mũi giày", opts: { viewBox: "200 50 200 150" } },
      { label: "Gót giày", opts: { viewBox: "20 30 200 165" } }
    ];
    const price = p.sale
      ? `<span class="now-sale">${money(p.sale)}</span><del>${money(p.price)}</del>`
      : `<span>${money(p.price)}</span>`;
    const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    return `
    <div class="wrap page-head" style="padding-bottom:12px">
      <nav class="crumbs" aria-label="Đường dẫn"><a href="#/">Trang chủ</a> / <a href="#/shop?cat=${p.cat}">${CATS[p.cat].name}</a> / <span>${esc(p.name)}</span></nav>
    </div>
    <div class="wrap pdp">
      <div class="pdp-gallery">
        <div class="thumbs" role="group" aria-label="Góc chụp">
          ${shots.map((s, i) => `<button style="background:${col.bg}" aria-pressed="${i === 0}" aria-label="${s.label}" data-shot="${i}">${shoeSVG(p, ci, s.opts)}</button>`).join("")}
        </div>
        <div class="main-shot" id="main-shot" style="background:${col.bg}">${shoeSVG(p, ci)}</div>
      </div>
      <div class="pdp-info">
        <div class="card-cat">${CATS[p.cat].name}${p.isNew ? ", mới về" : ""}</div>
        <h1 class="pdp-title display">${esc(p.name)}</h1>
        <div class="price">${price}</div>

        <div class="pdp-colors">
          <p>Màu: <span style="font-weight:400">${esc(col.name)}</span></p>
          <div class="color-opts">
            ${p.colors.map((x, i) => `<a href="#/p/${p.id}?c=${i}" style="background:${x.bg}" aria-label="Màu ${esc(x.name)}" ${i === ci ? 'aria-current="true"' : ""}>${shoeSVG(p, i)}</a>`).join("")}
          </div>
        </div>

        <div class="pdp-sizes">
          <div class="size-head"><span>Chọn size (EU)</span><a href="#/page/size">Bảng size</a></div>
          <div class="size-grid" role="group" aria-label="Size">
            ${SIZES.map(s => {
              const out = p.soldOut.includes(s);
              return `<button type="button" data-size="${s}" aria-pressed="false" ${out ? 'disabled aria-label="Size ' + s + ', hết hàng"' : ""}>${s}</button>`;
            }).join("")}
          </div>
          <p class="size-error" id="size-error" role="alert"></p>
        </div>

        <div class="pdp-actions">
          <button class="btn btn-block" id="add-btn">Thêm vào giỏ</button>
          <button class="btn btn-ghost btn-block" id="buy-btn">Mua ngay</button>
        </div>
        <ul class="pdp-perks">
          <li>Giao trong 2 giờ ở nội thành TP. HCM</li>
          <li>Miễn phí giao hàng cho đơn từ ${money(FREE_SHIP)}</li>
          <li>Đổi size miễn phí trong 30 ngày</li>
        </ul>

        <div class="pdp-details">
          <details class="acc" open><summary>Mô tả</summary><div class="acc-body"><p>${esc(p.desc)}</p></div></details>
          <details class="acc"><summary>Thông số</summary><div class="acc-body"><ul>${p.specs.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div></details>
          <details class="acc"><summary>Giao hàng và đổi trả</summary><div class="acc-body"><p>Giao toàn quốc trong 2 đến 4 ngày. Đổi size hoặc đổi mẫu trong 30 ngày nếu giày chưa qua sử dụng và còn tem.</p></div></details>
        </div>
      </div>
    </div>
    ${related.length ? `<section class="section wrap" style="padding-top:0">
      <div class="section-head"><h2 class="section-title display">Cùng môn chơi</h2><a href="#/shop?cat=${p.cat}">Xem tất cả</a></div>
      <div class="grid">${related.map(card).join("")}</div>
    </section>` : ""}`;
  }

  function bindProduct(id, params) {
    const p = byId[id];
    if (!p) return;
    const ci = Math.min(+params.get("c") || 0, p.colors.length - 1);
    let size = "";
    const err = $("#size-error");
    const shots = [{}, { flip: true }, { viewBox: "200 50 200 150" }, { viewBox: "20 30 200 165" }];

    $(".thumbs").addEventListener("click", e => {
      const b = e.target.closest("[data-shot]");
      if (!b) return;
      document.querySelectorAll(".thumbs button").forEach(x => x.setAttribute("aria-pressed", x === b));
      $("#main-shot").innerHTML = shoeSVG(p, ci, shots[+b.dataset.shot]);
    });
    $(".size-grid").addEventListener("click", e => {
      const b = e.target.closest("[data-size]");
      if (!b || b.disabled) return;
      size = b.dataset.size;
      document.querySelectorAll(".size-grid button").forEach(x => x.setAttribute("aria-pressed", x === b));
      err.textContent = "";
    });
    const tryAdd = () => {
      if (!size) { err.textContent = "Chọn size trước khi thêm vào giỏ."; return false; }
      addToCart(p.id, ci, size);
      return true;
    };
    $("#add-btn").addEventListener("click", () => { if (tryAdd()) { toast(`Đã thêm ${p.name}, size ${size} vào giỏ`); openCart(); } });
    $("#buy-btn").addEventListener("click", () => { if (tryAdd()) location.hash = "#/checkout"; });
  }

  /* ---------- Thanh toán ---------- */
  const COUPONS = { NIKEN10: 0.1, CHAYBO: 0.15 };
  let coupon = "";

  function totals() {
    const sub = cartSubtotal();
    const discount = coupon ? Math.round(sub * COUPONS[coupon] / 1000) * 1000 : 0;
    const ship = sub - discount >= FREE_SHIP || sub === 0 ? 0 : SHIP_FEE;
    return { sub, discount, ship, total: sub - discount + ship };
  }

  function summaryHTML() {
    const t = totals();
    return `<h2 class="display">Đơn hàng</h2>
      ${cart.map(l => {
        const p = byId[l.id];
        const col = p.colors[l.color] || p.colors[0];
        return `<div class="line-item"><div class="line-thumb" style="background:${col.bg}">${shoeSVG(p, l.color)}</div>
          <div><div class="line-name">${esc(p.name)}</div><div class="line-meta">${esc(col.name)}, size ${l.size}, SL ${l.qty}</div><div style="margin-top:6px;font-weight:700">${money(priceOf(p) * l.qty)}</div></div></div>`;
      }).join("")}
      <form class="coupon" id="coupon-form">
        <label for="coupon-input" class="sr-only">Mã giảm giá</label>
        <input id="coupon-input" placeholder="Mã giảm giá (thử NIKEN10)" value="${esc(coupon)}">
        <button type="submit">Áp dụng</button>
      </form>
      <p class="coupon-msg" id="coupon-msg" role="status"></p>
      <div class="sum-row"><span>Tạm tính</span><span>${money(t.sub)}</span></div>
      ${t.discount ? `<div class="sum-row"><span>Giảm giá (${coupon})</span><span>−${money(t.discount)}</span></div>` : ""}
      <div class="sum-row"><span>Phí giao hàng</span><span>${t.ship ? money(t.ship) : "Miễn phí"}</span></div>
      <div class="sum-row total"><span>Tổng cộng</span><span>${money(t.total)}</span></div>`;
  }

  function pageCheckout() {
    if (!cart.length) {
      return `<div class="wrap done"><h1 class="display">Giỏ hàng đang trống</h1><p>Thêm ít nhất một đôi giày vào giỏ để thanh toán.</p><a href="#/shop" class="btn">Xem tất cả giày</a></div>`;
    }
    return `
    <div class="wrap page-head">
      <nav class="crumbs" aria-label="Đường dẫn"><a href="#/">Trang chủ</a> / <span>Thanh toán</span></nav>
      <h1 class="page-title display">Thanh toán</h1>
    </div>
    <div class="wrap checkout">
      <form class="form-card" id="checkout-form" novalidate>
        <h2 class="display">Thông tin nhận hàng</h2>
        <div class="field"><label for="f-name">Họ và tên</label><input id="f-name" name="name" autocomplete="name" required><span class="err"></span></div>
        <div class="field-row">
          <div class="field"><label for="f-phone">Số điện thoại</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required><span class="err"></span></div>
          <div class="field"><label for="f-email">Email (không bắt buộc)</label><input id="f-email" name="email" type="email" autocomplete="email"><span class="err"></span></div>
        </div>
        <div class="field"><label for="f-address">Địa chỉ</label><input id="f-address" name="address" autocomplete="street-address" placeholder="Số nhà, tên đường, phường" required><span class="err"></span></div>
        <div class="field-row">
          <div class="field"><label for="f-city">Tỉnh / Thành phố</label>
            <select id="f-city" name="city" required>
              <option value="">Chọn tỉnh / thành</option>
              <option>TP. Hồ Chí Minh</option><option>Hà Nội</option><option>Đà Nẵng</option><option>Cần Thơ</option><option>Hải Phòng</option><option>Tỉnh khác</option>
            </select><span class="err"></span></div>
          <div class="field"><label for="f-note">Ghi chú</label><input id="f-note" name="note" placeholder="Ví dụ: giao giờ hành chính"><span class="err"></span></div>
        </div>

        <h2 class="display">Cách thanh toán</h2>
        <label class="pay-opt"><input type="radio" name="pay" value="cod" checked><div><strong>Trả tiền khi nhận hàng</strong><span>Kiểm tra giày rồi mới trả tiền.</span></div></label>
        <label class="pay-opt"><input type="radio" name="pay" value="bank"><div><strong>Chuyển khoản ngân hàng</strong><span>Thông tin chuyển khoản hiện sau khi đặt hàng.</span></div></label>
        <label class="pay-opt"><input type="radio" name="pay" value="store"><div><strong>Nhận và trả tại cửa hàng</strong><span>12 Lê Lợi, Quận 1. Giữ hàng trong 3 ngày.</span></div></label>

        <button class="btn btn-block" type="submit" style="margin-top:18px">Đặt hàng</button>
        <p style="margin-top:12px;font-size:13px;color:var(--ink-soft)">Đây là website mô phỏng cho bài tập nhóm. Không có đơn hàng thật nào được tạo và không có dữ liệu nào được gửi đi.</p>
      </form>
      <aside class="summary" id="summary">${summaryHTML()}</aside>
    </div>`;
  }

  function bindCheckout() {
    const form = $("#checkout-form");
    if (!form) return;
    const summary = $("#summary");
    summary.addEventListener("submit", e => {
      if (e.target.id !== "coupon-form") return;
      e.preventDefault();
      const code = $("#coupon-input").value.trim().toUpperCase();
      let msg, ok;
      if (!code) { coupon = ""; msg = "Đã bỏ mã giảm giá."; ok = true; }
      else if (COUPONS[code]) { coupon = code; msg = `Đã áp dụng ${code}: giảm ${COUPONS[code] * 100}%.`; ok = true; }
      else { msg = `Mã “${code}” không tồn tại. Kiểm tra lại chính tả.`; ok = false; }
      summary.innerHTML = summaryHTML();
      const m = $("#coupon-msg");
      m.textContent = msg;
      m.className = "coupon-msg " + (ok ? "ok" : "bad");
    });

    const rules = {
      name: v => v.trim().length >= 2 || "Nhập họ và tên người nhận.",
      phone: v => /^0\d{9}$/.test(v.replace(/\s/g, "")) || "Số điện thoại gồm 10 số, bắt đầu bằng 0.",
      email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Email chưa đúng định dạng, ví dụ ten@gmail.com.",
      address: v => v.trim().length >= 6 || "Nhập địa chỉ nhận hàng.",
      city: v => !!v || "Chọn tỉnh hoặc thành phố."
    };
    function check(input) {
      const rule = rules[input.name];
      if (!rule) return true;
      const res = rule(input.value);
      const field = input.closest(".field");
      field.classList.toggle("invalid", res !== true);
      field.querySelector(".err").textContent = res === true ? "" : res;
      input.setAttribute("aria-invalid", res !== true);
      return res === true;
    }
    form.addEventListener("blur", e => { if (e.target.name) check(e.target); }, true);
    form.addEventListener("submit", e => {
      e.preventDefault();
      let first = null;
      Object.keys(rules).forEach(k => { const el = form.elements[k]; if (!check(el) && !first) first = el; });
      if (first) { first.focus(); return; }
      const code = "NK" + String(Date.now()).slice(-6);
      const name = form.elements.name.value.trim();
      const pay = form.elements.pay.value;
      cart = [];
      coupon = "";
      saveCart();
      location.hash = `#/done/${code}?n=${encodeURIComponent(name)}&pay=${pay}`;
    });
  }

  function pageDone(code, params) {
    const name = params.get("n") || "bạn";
    const pay = params.get("pay");
    const payText = pay === "bank" ? "Thông tin chuyển khoản đã được gửi qua tin nhắn." : pay === "store" ? "Giày được giữ tại 12 Lê Lợi trong 3 ngày." : "Bạn trả tiền khi nhận hàng.";
    return `<div class="wrap done">
      <div class="done-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
      <h1 class="display">Đã đặt hàng</h1>
      <p>Cảm ơn ${esc(name)}. Mã đơn của bạn là <strong>${esc(code)}</strong>. ${payText}</p>
      <p style="font-size:14px">(Đơn mô phỏng, không có hàng được giao thật.)</p>
      <a href="#/" class="btn">Về trang chủ</a>
    </div>`;
  }

  /* ---------- Trang thông tin ---------- */
  const PAGES = {
    size: { title: "Bảng size", body: `<p>Đo chiều dài bàn chân từ gót đến ngón dài nhất, rồi chọn size gần nhất. Nếu nằm giữa hai size, chọn size lớn hơn.</p>
      <table class="size-table"><thead><tr><th>EU</th><th>US nam</th><th>Chiều dài chân (cm)</th></tr></thead><tbody>
      ${[["38", "5.5", "24"], ["39", "6.5", "24.5"], ["40", "7", "25"], ["41", "8", "26"], ["42", "8.5", "26.5"], ["43", "9.5", "27.5"], ["44", "10", "28"], ["45", "11", "29"]].map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}
      </tbody></table>` },
    ship: { title: "Giao hàng và đổi trả", body: `<h2 class="display">Giao hàng</h2><p>Nội thành TP. HCM giao trong 2 giờ nếu đặt trước 17:00. Các tỉnh khác nhận hàng sau 2 đến 4 ngày. Miễn phí giao hàng cho đơn từ ${money(FREE_SHIP)}, đơn nhỏ hơn tính phí ${money(SHIP_FEE)}.</p>
      <h2 class="display">Đổi trả</h2><p>Đổi size hoặc đổi mẫu miễn phí trong 30 ngày, với điều kiện giày chưa qua sử dụng, còn hộp và tem. Mang giày đến cửa hàng hoặc gọi hotline để được lấy hàng tận nơi.</p>` },
    about: { title: "Về Niken", body: `<p>Niken là cửa hàng giày Nike mô phỏng, được làm cho bài tập nhóm về thương mại điện tử. Giao diện lấy cảm hứng từ các cửa hàng dựng trên nền tảng Haravan: trang chủ có banner, danh mục, lưới sản phẩm, trang chi tiết, giỏ hàng và thanh toán.</p>
      <p>Website không bán hàng thật, không thu thập thông tin và không liên kết với Nike, Inc. Tên sản phẩm chỉ dùng cho mục đích học tập.</p>` }
  };
  function pageInfo(key) {
    const pg = PAGES[key];
    if (!pg) return pageNotFound();
    return `<div class="wrap page-head"><nav class="crumbs" aria-label="Đường dẫn"><a href="#/">Trang chủ</a> / <span>${pg.title}</span></nav><h1 class="page-title display">${pg.title}</h1></div>
      <div class="wrap prose">${pg.body}</div>`;
  }

  function pageNotFound() {
    return `<div class="wrap done"><h1 class="display">Không tìm thấy trang này</h1><p>Đường dẫn có thể đã thay đổi. Quay lại trang chủ để tiếp tục mua sắm.</p><a href="#/" class="btn">Về trang chủ</a></div>`;
  }

  /* ---------- Điều hướng ---------- */
  function route() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, query] = raw.split("?");
    const params = new URLSearchParams(query || "");
    const parts = path.split("/").filter(Boolean);
    const main = $("#main");
    const fresh = main.cloneNode(false); // bỏ các listener cũ
    main.replaceWith(fresh);

    let html, bind = () => {}, title = "Niken – Giày Nike chính hãng";
    if (!parts.length) html = pageHome();
    else if (parts[0] === "shop") { html = pageShop(params); bind = () => bindShop(params); title = "Cửa hàng – Niken"; }
    else if (parts[0] === "p") { html = pageProduct(parts[1], params); bind = () => bindProduct(parts[1], params); title = (byId[parts[1]] ? byId[parts[1]].name : "Sản phẩm") + " – Niken"; }
    else if (parts[0] === "checkout") { html = pageCheckout(); bind = bindCheckout; title = "Thanh toán – Niken"; }
    else if (parts[0] === "done") { html = pageDone(parts[1] || "", params); title = "Đã đặt hàng – Niken"; }
    else if (parts[0] === "page") { html = pageInfo(parts[1]); title = (PAGES[parts[1]] || { title: "Niken" }).title + " – Niken"; }
    else html = pageNotFound();

    fresh.innerHTML = html;
    document.title = title;
    bind();

    // đánh dấu menu đang chọn
    document.querySelectorAll(".main-nav a").forEach(a => {
      const h = a.getAttribute("href");
      const on = parts[0] === "shop" && (h === "#/shop?cat=" + params.get("cat") || (h === "#/shop?sale=1" && params.get("sale") === "1" && !params.get("cat")));
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    if (drawer.classList.contains("open")) closeCart();
    $("#main-nav").classList.remove("open");
    $(".menu-toggle").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  /* ---------- Header ---------- */
  $(".menu-toggle").addEventListener("click", e => {
    const open = $("#main-nav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  $("#search-form").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#search-input").value.trim();
    location.hash = q ? "#/shop?q=" + encodeURIComponent(q) : "#/shop";
  });

  window.addEventListener("hashchange", route);
  renderCartCount();
  renderDrawer();
  route();
})();
