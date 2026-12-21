document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    const postsContainer = document.getElementById('posts-container');
    const paginationContainer = document.getElementById('pagination-container');
    const allPostsContainer = document.getElementById('all-posts-container');
    const technicalCheckbox = document.getElementById('filter-technical');
    const nonTechnicalCheckbox = document.getElementById('filter-non-technical');

    let allPosts = [];
    let filteredPosts = [];
    let currentPage = 1;
    const postsPerPage = Number(postsContainer.dataset.postsPerPage) || 5;

    // Initialize posts from the hidden container
    function initializePosts() {
        const postElements = allPostsContainer.querySelectorAll('.post-homepage-preview');
        allPosts = Array.from(postElements);
        applyFilters();
    }

    // Apply search term and technical / non-technical filters together
    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const showTechnical = technicalCheckbox.checked;
        const showNonTechnical = nonTechnicalCheckbox.checked;

        filteredPosts = allPosts.filter(post => {
            const isTechnical = post.dataset.technical === 'true';
            if (isTechnical && !showTechnical) return false;
            if (!isTechnical && !showNonTechnical) return false;
            if (searchTerm === '') return true;
            const title = post.querySelector('.post-homepage-title').textContent.toLowerCase();
            return title.includes(searchTerm);
        });

        currentPage = 1;
        renderPosts();
        renderPagination();
    }

    // Render posts for current page
    function renderPosts() {
        const startIndex = (currentPage - 1) * postsPerPage;
        const endIndex = startIndex + postsPerPage;
        const postsToShow = filteredPosts.slice(startIndex, endIndex);

        postsContainer.innerHTML = '';

        if (filteredPosts.length === 0) {
            const message = document.createElement('p');
            message.className = 'no-posts-message';
            message.textContent = (!technicalCheckbox.checked && !nonTechnicalCheckbox.checked)
                ? 'There are no posts to show. Adjust the filters above.'
                : 'There are no posts matching your search. Try a different title or adjust the filters.';
            postsContainer.appendChild(message);
            return;
        }

        postsToShow.forEach(post => {
            postsContainer.appendChild(post.cloneNode(true));
        });
    }

    // Render pagination
    function renderPagination() {
        const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

        if (totalPages <= 1) {
            paginationContainer.innerHTML = '';
            return;
        }

        let paginationHTML = '';

        // First page link
        if (currentPage > 1) {
            paginationHTML += `<a href="#" onclick="changePage(1)">« First</a>`;
        }

        // Previous page link
        if (currentPage > 1) {
            paginationHTML += `<a href="#" onclick="changePage(${currentPage - 1})">‹ Previous</a>`;
        }

        // Page numbers
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, currentPage + 2);

        for (let i = startPage; i <= endPage; i++) {
            if (i === currentPage) {
                paginationHTML += `<span class="page-number current">${i}</span>`;
            } else {
                paginationHTML += `<a href="#" onclick="changePage(${i})">${i}</a>`;
            }
        }

        // Next page link
        if (currentPage < totalPages) {
            paginationHTML += `<a href="#" onclick="changePage(${currentPage + 1})">Next ›</a>`;
        }

        // Last page link
        if (currentPage < totalPages) {
            paginationHTML += `<a href="#" onclick="changePage(${totalPages})">Last »</a>`;
        }

        paginationContainer.innerHTML = paginationHTML;
    }

    // Change page
    window.changePage = function(page) {
        currentPage = page;
        renderPosts();
        renderPagination();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Search and filter functionality
    searchInput.addEventListener('input', applyFilters);
    technicalCheckbox.addEventListener('change', applyFilters);
    nonTechnicalCheckbox.addEventListener('change', applyFilters);

    // Initialize on page load
    initializePosts();
});
