$(document).ready(function () {
    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    let scrollTimeout;
    $(window).on('scroll load', function () {
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            $('#menu').removeClass('fa-times');
            $('.navbar').removeClass('nav-toggle');

            if (window.scrollY > 60) {
                document.querySelector('#scroll-top').classList.add('active');
            } else {
                document.querySelector('#scroll-top').classList.remove('active');
            }
        }, 50);
    });
});


// ✅ Tab visibility
document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === "visible") {
        document.title = "Projects | Portfolio Aditya Singh";
        $("#favicon").attr("href", "../assets/Tababhi-DhQ-9upT.webp");
    } else {
        document.title = "Come Back To Portfolio";
        $("#favicon").attr("href", "../assets/Tababhi-DhQ-9upT.webp");
    }
});


// ================= FETCH PROJECTS =================
function getProjects() {
    return fetch("./projects.json")
        .then(response => {
            if (!response.ok) throw new Error('Failed to load projects');
            return response.json();
        })
        .catch(error => {
            console.error('Error loading projects:', error);
            return [];
        });
}


// ================= SHOW PROJECTS =================
function showProjects(projects) {
    let projectsContainer = document.querySelector(".work .box-container");
    if (!projectsContainer) return;

    let projectsHTML = "";

    projects.forEach(project => {
        const categories = Array.isArray(project.category)
            ? project.category.join(' ')
            : project.category;

        const imagePath = `../assets/images/projects/${project.image}.png`;

        projectsHTML += `
        <div class="grid-item ${categories}">
            <div class="box tilt" style="width: 380px; margin: 1rem">
                <img 
                    draggable="false" 
                    src="${imagePath}" 
                    alt="${project.name}" 
                    loading="lazy"
                    width="380"
                    height="250"
                    onerror="this.src='../assets/Tababhi.png'"
                />
                <div class="content">
                    <div class="tag">
                        <h3>${project.name}</h3>
                    </div>
                    <div class="desc">
                        <p>${project.desc}</p>
                        <div class="btns">
                            <a href="${project.links.view}" class="btn" target="_blank">
                                <i class="fas fa-eye"></i> View
                            </a>
                            <a href="${project.links.code}" class="btn" target="_blank">
                                Code <i class="fas fa-code"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    });

    projectsContainer.innerHTML = projectsHTML;

    initIsotope();
}


// ================= ISOTOPE =================
function initIsotope() {
    const $container = $('.work .box-container'); // ✅ FIXED
    if ($container.length === 0 || !$.fn.isotope) return;

    const $grid = $container.isotope({
        itemSelector: '.grid-item',
        layoutMode: 'fitRows',
        transitionDuration: '0.3s',
        percentPosition: true
    });

    $('.button-group').on('click', 'button', function () {
        $('.button-group').find('.is-checked').removeClass('is-checked');
        $(this).addClass('is-checked');
        var filterValue = $(this).attr('data-filter');
        $grid.isotope({ filter: filterValue });
    });
}


// ================= LOAD =================
getProjects().then(data => {
    showProjects(data);
});


// ================= ✅ YOUR TAWK CHAT =================
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
    window.addEventListener('load', function () {
        var s1 = document.createElement("script"),
            s0 = document.getElementsByTagName("script")[0];
        s1.async = true;

        // ✅ TERA UPDATED LINK
        s1.src = 'https://embed.tawk.to/699b4f465da48c1c32d42c38/1ji3arbhe';

        s1.charset = 'UTF-8';
        s1.setAttribute('crossorigin', '*');
        s0.parentNode.insertBefore(s1, s0);
    });
})();