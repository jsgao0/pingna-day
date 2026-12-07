import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pingna Day — Taiwan's Sparkling Tea Brand",
  description: "Pingna Day | Paochong Sparkling Tea and Orange-Scented Sparkling Tea. From Pinglin, Taiwan — honoring tradition, embracing innovation.",
};

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: `
  <!-- Floating Bubbles -->
  <div class="bubbles-container" aria-hidden="true" id="bubbles"></div>

  <!-- Header -->
  <header id="site-header">
    <nav class="container">
      <div class="logo">
        <a href="#hero"><img src="https://www.pingna-day.com/assets/images/pingna_day_logo.png" alt="Pingna Day 坪常日" /></a>
      </div>
      <button class="nav-toggle" aria-label="Menu" id="navToggle">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">
        <li><a href="#sparkling">Sparkling Tea</a></li>
        <li><a href="#story">Our Story</a></li>
        <li><a href="#products">Products</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="../zh/" class="lang-switch">中文</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <!-- Top Hero: Party & Occasion Promotion -->
    <section id="hero" class="promo-hero">
      <div class="promo-hero-inner">
        <div class="promo-hero-image">
          <img src="/assets/images/sparkling_tea_party_promotion.jpg" alt="Pingna Day Sparkling Tea — Ready to Chill and Share" />
        </div>
        <div class="promo-hero-copy">
          <span class="section-label">Pop Open · Chill &amp; Share</span>
          <h1>Elevate Every Gathering &amp; Hospitality Moment with Real Sparkling Tea</h1>
          <p class="promo-hero-lead">
            Crafted with Pinglin Wenshan Paochong tea and local Taiwanese citrus, Pingna Day Sparkling Tea is sugar-free, alcohol-free, and ready to serve anytime—from outdoor parties to refined dining tables.
          </p>
        </div>

        <div class="promo-scenarios">
          <div class="promo-scenario-card">
            <h3>Outdoor Picnics &amp; Parties</h3>
            <p>Chill in a cooler for instant refreshment—a crisp, zero-sugar alternative for picnics, camping, and celebrations.</p>
          </div>
          <div class="promo-scenario-card">
            <h3>Dining &amp; Beverage Pairing</h3>
            <p>Fine bubbles and natural floral-citrus notes cleanse the palate, making it an ideal zero-proof pairing for restaurants, cafés, and bistros.</p>
          </div>
          <div class="promo-scenario-card">
            <h3>Corporate Meetings &amp; Events</h3>
            <p>Sleek ready-to-drink cans rooted in Taiwanese tea heritage—perfect for client hospitality, conferences, and office breakrooms.</p>
          </div>
        </div>

        <div class="promo-b2b-box">
          <h2>Free Sample Tasting for F&amp;B &amp; Corporate Partners</h2>
          <p>
            Restaurants, hospitality venues, retailers, and corporate teams are welcome to request a complimentary 2-can sample set (Sparkling Paochong Tea + Sparkling Orange Scented Tea).
          </p>
          <div class="promo-actions">
            <a href="/en/corporate-sample/" class="btn-primary">Request Free Sample (2-Can Set)</a>
            <a href="#sparkling" class="btn-outline-teal">Explore Sparkling Tea</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2025 APEC Korea -->
    <section id="apec" class="apec-section">
      <div class="hero-content">
        <h2>
          <span class="hero-brand">Pingna Day</span>
          <span class="hero-tagline" style="color: #00747a; font-weight: 700; margin-top: 8px;">Official Sponsor of 2025
            APEC Korea Taiwan Pavilion</span>
        </h2>
        <p class="hero-subtitle" style="font-size: 1.5rem; color: #333; margin-top: 10px;">Taiwanese Tea, Shining on the
          Global Stage</p>
      </div>
      <div class="hero-campaign-image">
        <img src="https://www.pingna-day.com/campaigns/2025-apec-korea/images/000_picture_with_banner.jpg" alt="2025 APEC Korea Scene" />
      </div>
      <div class="hero-buttons">
        <a href="/en/campaigns/2025-apec-korea" class="btn-primary" style="background: #00747a;">View APEC Live</a>
        <a href="#sparkling" class="btn-outline-teal">Explore Sparkling Tea</a>
      </div>
    </section>

    <!-- Star Products: Sparkling Tea -->
    <section id="sparkling" class="sparkling-section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">Signature Products</span>
          <h2>Pingna Day Sparkling Tea</h2>
          <p>Sugar-free · Alcohol-free · Real Tea Sparkling</p>
        </div>
        <div class="sparkling-grid">
          <!-- Sparkling Paochong -->
          <div class="sparkling-card reveal reveal-delay-1">
            <div class="sparkling-card-image">
              <img class="lightbox-trigger"
                data-gallery="/assets/images/new-sparkling-teas/sparkling_paochong_chilled.jpg,/assets/images/new-sparkling-teas/sparkling_paochong_front.jpg,/assets/images/new-sparkling-teas/sparkling_paochong_pouring.jpg,/assets/images/new-sparkling-teas/sparkling_paochong_with_glass.jpg,/assets/images/new-sparkling-teas/sparkling_duo_cans.jpg,/assets/images/new-sparkling-teas/sparkling_six_pack_1.jpg,/assets/images/new-sparkling-teas/sparkling_cooler_top.jpg,/assets/images/new-sparkling-teas/sparkling_cooler_side.jpg"
                src="/assets/images/new-sparkling-teas/sparkling_paochong_chilled.jpg" alt="Sparkling Paochong Tea" />
            </div>
            <div class="sparkling-card-content">
              <h3>Sparkling Paochong Tea</h3>
              <p>
                Wenshan Paochong tea is renowned for its light fermentation and natural floral aroma. We've combined it
                with sparkling water to create an innovative, refreshing drink — perfect for everyday enjoyment or
                lively gatherings.
              </p>
              <div class="product-tags">
                <span>Floral</span><span>Honey-green</span><span>Sugar-free</span><span>Alcohol-free</span>
              </div>
              <div class="purchase-links">
                <a class="btn-purchase" href="https://shop.pingna-day.com/categories/%E5%8C%85%E7%A8%AE%E6%B0%A3%E6%B3%A1%E8%8C%B6"
                  target="_blank" rel="noopener noreferrer">
                  Official Store
                </a>
                <a class="btn-purchase-alt" href="https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=14813200"
                  target="_blank" rel="noopener noreferrer">
                  momo
                </a>
                <a class="btn-purchase-alt" href="https://www.wonderfulfood.com.tw/Product/UFJEMDIxOTEwMDAwNA%3D%3D"
                  target="_blank" rel="noopener noreferrer">
                  Wonderful Food
                </a>
              </div>
            </div>
          </div>
          <!-- Sparkling Orange -->
          <div class="sparkling-card sparkling-card-orange reveal reveal-delay-2">
            <div class="sparkling-card-image">
              <img class="lightbox-trigger"
                data-gallery="/assets/images/new-sparkling-teas/sparkling_orange_chilled.jpg,/assets/images/new-sparkling-teas/sparkling_orange_front.jpg,/assets/images/new-sparkling-teas/sparkling_orange_pouring.jpg,/assets/images/new-sparkling-teas/sparkling_orange_back.jpg,/assets/images/new-sparkling-teas/sparkling_duo_cans.jpg,/assets/images/new-sparkling-teas/sparkling_six_pack_2.jpg,/assets/images/new-sparkling-teas/sparkling_cooler_top.jpg,/assets/images/new-sparkling-teas/sparkling_cooler_side.jpg"
                src="/assets/images/new-sparkling-teas/sparkling_orange_chilled.jpg" alt="Sparkling Orange Scented Tea" />
            </div>
            <div class="sparkling-card-content">
              <h3>Sparkling Orange Scented Tea</h3>
              <p>
                Inspired by Pinglin's citrus-growing heritage, this drink blends the refreshing essence of local oranges
                with Paochong tea. The natural sweet-tart citrus harmonizes with gentle bubbles for a layered taste
                experience.
              </p>
              <div class="product-tags">
                <span>Citrus</span><span>Sweet-tart</span><span>Sparkling</span><span>Local</span>
              </div>
              <div class="purchase-links">
                <a class="btn-purchase" href="https://shop.pingna-day.com/categories/%E6%A9%98%E9%A6%99%E6%B0%A3%E6%B3%A1%E8%8C%B6"
                  target="_blank" rel="noopener noreferrer">
                  Official Store
                </a>
                <a class="btn-purchase-alt" href="https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=14813200"
                  target="_blank" rel="noopener noreferrer">
                  momo
                </a>
                <a class="btn-purchase-alt" href="https://www.wonderfulfood.com.tw/Product/UFJEMDIxOTEwMDAwNQ%3D%3D"
                  target="_blank" rel="noopener noreferrer">
                  Wonderful Food
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Brand Story -->
    <section id="story" class="story-section">
      <div class="container">
        <div class="story-grid">
          <div class="story-image reveal">
            <img src="https://www.pingna-day.com/assets/images/pingna_day_home_1.jpg" alt="Pinglin Tea Farm" />
          </div>
          <div class="story-content reveal reveal-delay-1">
            <span class="section-label section-label-light">Our Story</span>
            <h2>Terroir Shapes Pingna Day</h2>
            <p>
              Over 200 years ago, tea farmers from Anxi, Fujian settled in Pinglin, bringing centuries of tea-making
              expertise. Combined with Pinglin's unique climate and geography, they cultivated exceptional tea
              renowned worldwide.
            </p>
            <p>
              In Pinglin, every home is a tea factory. "Honoring tradition, embracing innovation" — we bring
              Pinglin's unique terroir to the world. Come visit Pinglin and experience what we call "Pingna Day."
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Other Products -->
    <section id="products" class="products-section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">More from Pingna Day</span>
          <h2>Explore More Products</h2>
        </div>
        <div class="products-grid">
          <!-- Paochong Tea -->
          <div class="product-card reveal reveal-delay-1">
            <div class="product-card-image">
              <img class="lightbox-trigger"
                data-gallery="../assets/images/paochong_tea_bag.jpg,../assets/images/paochong_tea_with_tree.jpg,../assets/images/paochong_tea_with_cup.jpg"
                src="https://www.pingna-day.com/assets/images/paochong_tea_bag.jpg" alt="Pinglin Wenshan Paochong Tea" />
            </div>
            <div class="product-card-content">
              <h3>Wenshan Paochong Tea</h3>
              <p>
                Dark green, strip-shaped leaves with an elegant floral aroma and a refreshing, smooth taste.
                Honey-green liquor with jasmine, orchid, and gardenia notes.
              </p>
              <div class="purchase-links">
                <a class="btn-purchase" href="https://www.momoshop.com.tw/product/15369067"
                  target="_blank" rel="noopener noreferrer">
                  momo
                </a>
                <a class="btn-purchase-alt" href="https://www.wonderfulfood.com.tw/Product/UFJEMDIxOTEwMDAwMg%3D%3D"
                  target="_blank" rel="noopener noreferrer">
                  Wonderful Food
                </a>
              </div>
            </div>
          </div>
          <!-- Honey Black Tea -->
          <div class="product-card reveal reveal-delay-2">
            <div class="product-card-image">
              <img class="lightbox-trigger"
                data-gallery="../assets/images/honey_black_tea_bag.jpg,../assets/images/honey_black_tea_with_tree.jpg,../assets/images/honey_black_tea_with_cup.jpg"
                src="https://www.pingna-day.com/assets/images/honey_black_tea_bag.jpg" alt="Pinglin Honey Black Tea" />
            </div>
            <div class="product-card-content">
              <h3>Pinglin Honey Black Tea</h3>
              <p>
                A gift from nature — leafhopper-kissed tea leaves create a unique honeyed aroma. Floral, fruity,
                and honeyed notes coexist in a radiant red liquor.
              </p>
              <div class="purchase-links">
                <a class="btn-purchase" href="https://www.momoshop.com.tw/product/15369067"
                  target="_blank" rel="noopener noreferrer">
                  momo
                </a>
                <a class="btn-purchase-alt" href="https://www.wonderfulfood.com.tw/Product/UFJEMDIxOTEwMDAwMw%3D%3D"
                  target="_blank" rel="noopener noreferrer">
                  Wonderful Food
                </a>
              </div>
            </div>
          </div>
          <!-- Tea Candy -->
          <div class="product-card reveal reveal-delay-3">
            <div class="product-card-image">
              <img class="lightbox-trigger"
                data-gallery="../assets/images/paochong_tea_candy.png,../assets/images/paochong_tea_candy_with_powder.jpg"
                src="https://www.pingna-day.com/assets/images/paochong_tea_candy.png" alt="Paochong Tea Candy" />
            </div>
            <div class="product-card-content">
              <h3>Paochong Tea Candy</h3>
              <p>
                Ground Paochong tea powder blended with natural cane sugar. Preserves the tea's elegant flavor
                with a smooth, melt-in-the-mouth richness. Perfect as a gift.
              </p>
              <div class="purchase-links">
                <a class="btn-purchase" href="https://shop.pingna-day.com/categories/%E8%8C%B6%E7%B3%96"
                  target="_blank" rel="noopener noreferrer">
                  Official Store
                </a>
                <a class="btn-purchase-alt" href="https://www.wonderfulfood.com.tw/Product/UFJEMDIxOTEwMDAwOA%3D%3D"
                  target="_blank" rel="noopener noreferrer">
                  Wonderful Food
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="contact-section">
      <div class="container reveal">
        <h2>Contact Us</h2>
        <p>
          Have questions or want to learn more? Reach out to us!
        </p>
        <form action="https://formspree.io/f/mzdwbqjg" method="POST" class="contact-form" style="max-width: 500px; margin: 0 auto; display: flex; flex-direction: column; gap: 15px; margin-top: 20px;">
          <input type="text" name="name" placeholder="Your Name" required style="padding: 10px; border: 1px solid #ccc; border-radius: 4px;" />
          <input type="email" name="email" placeholder="Your Email" required style="padding: 10px; border: 1px solid #ccc; border-radius: 4px;" />
          <input type="tel" name="phone" placeholder="Your Phone Number" required style="padding: 10px; border: 1px solid #ccc; border-radius: 4px;" />
          <textarea name="message" placeholder="Your Message" required rows="4" style="padding: 10px; border: 1px solid #ccc; border-radius: 4px;"></textarea>
          <button type="submit" class="btn-primary" style="background: #00747a; color: #fff; padding: 10px; border: none; border-radius: 4px; cursor: pointer; font-size: 1rem;">Submit</button>
        </form>
      </div>
    </section>
  </main>

  <!-- Footer Image -->
  <img src="https://www.pingna-day.com/assets/images/pingna_day_home_2.jpg" alt="Pinglin River" style="width:100%;display:block;" />

  <footer>
    <div class="footer-social">
      <a target="_blank" href="https://www.facebook.com/Pingna.Day" rel="noopener noreferrer">Facebook</a>
      <a target="_blank" href="https://instagram.com/pingna.day" rel="noopener noreferrer">Instagram</a>
      <a target="_blank" href="https://www.threads.com/@pingna.day" rel="noopener noreferrer">Threads</a>
    </div>
    <div class="footer-company">
      <div>坪常日股份有限公司 Pingna Day Co. Ltd.</div>
      <div><a href="tel:+886226656068">+886 2-2665-6068</a></div>
    </div>
    <p class="footer-copy">&copy; 2026 Pingna Day. All rights reserved.</p>
  </footer>


  <!-- Lightbox DOM -->
  <div id="lightbox" class="lightbox">
    <button id="lightboxClose" class="lightbox-close">&times;</button>
    <button id="lightboxPrev" class="lightbox-btn lightbox-prev">&#10094;</button>
    <div class="lightbox-content">
      <img id="lightboxImg" src="" alt="Gallery Image" />
    </div>
    <button id="lightboxNext" class="lightbox-btn lightbox-next">&#10095;</button>
  </div>

  <script>
    // Mobile nav toggle
    document.getElementById('navToggle').addEventListener('click', function () {
      document.getElementById('navLinks').classList.toggle('open');
    });
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        document.getElementById('navLinks').classList.remove('open');
      });
    });

    // Header scroll effect
    var header = document.getElementById('site-header');
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Scroll reveal
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });

    // Generate floating bubbles
    (function () {
      var container = document.getElementById('bubbles');
      var count = 18;
      for (var i = 0; i < count; i++) {
        var bubble = document.createElement('div');
        bubble.className = 'bubble';
        var size = Math.random() * 20 + 6;
        var left = Math.random() * 100;
        var duration = Math.random() * 12 + 10;
        var delay = Math.random() * 15;
        var drift = (Math.random() - 0.5) * 80;
        bubble.style.cssText =
          'width:' + size + 'px;height:' + size + 'px;' +
          'left:' + left + '%;' +
          'animation-duration:' + duration + 's;' +
          'animation-delay:' + delay + 's;' +
          '--drift:' + drift + 'px;';
        container.appendChild(bubble);
      }
    })();

    // Lightbox Logic
    (function () {
      var lightbox = document.getElementById("lightbox");
      var lightboxImg = document.getElementById("lightboxImg");
      var btnPrev = document.getElementById("lightboxPrev");
      var btnNext = document.getElementById("lightboxNext");
      var currentGallery = [];
      var currentIndex = 0;

      function openLightbox(galleryStr, index) {
        if (!galleryStr) return;
        currentGallery = galleryStr.split(",");

        // Preload images
        currentGallery.forEach(function (src) {
          var img = new Image();
          img.src = src;
        });

        currentIndex = index || 0;
        updateImage();
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden"; // prevent background scrolling
      }

      function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
      }

      function updateImage() {
        if (currentGallery.length === 0) return;
        // Instantly switch source
        lightboxImg.src = currentGallery[currentIndex];
        lightboxImg.style.opacity = 1;

        btnPrev.style.display = currentGallery.length > 1 ? "flex" : "none";
        btnNext.style.display = currentGallery.length > 1 ? "flex" : "none";
      }

      function nextImage(e) {
        if (e) e.stopPropagation();
        if (currentGallery.length <= 1) return;
        currentIndex = (currentIndex + 1) % currentGallery.length;
        updateImage();
      }

      function prevImage(e) {
        if (e) e.stopPropagation();
        if (currentGallery.length <= 1) return;
        currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
        updateImage();
      }

      document.querySelectorAll(".lightbox-trigger").forEach(function (el) {
        el.addEventListener("click", function () {
          openLightbox(this.getAttribute("data-gallery"), 0);
        });
      });

      document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox || e.target.classList.contains("lightbox-content")) {
          closeLightbox();
        }
      });

      btnNext.addEventListener("click", nextImage);
      btnPrev.addEventListener("click", prevImage);

      document.addEventListener("keydown", function (e) {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
      });
    })();

  </script>
` }} />
    </>
  );
}