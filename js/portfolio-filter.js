/* ==========================================
   MATHEUS REZENDE - ENGENHEIRO CIVIL
   Portfolio Filter Script
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

  var filterButtons = document.querySelectorAll('.filter-btn');
  var portfolioItems = document.querySelectorAll('.portfolio-item');

  if (!filterButtons.length || !portfolioItems.length) return;

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      // Update active button
      filterButtons.forEach(function (btn) {
        btn.classList.remove('active');
      });
      this.classList.add('active');

      var filter = this.getAttribute('data-filter');

      // Filter items
      portfolioItems.forEach(function (item) {
        if (filter === 'all' || item.classList.contains(filter)) {
          item.style.display = '';
          item.classList.remove('hidden');
        } else {
          item.style.display = 'none';
          item.classList.add('hidden');
        }
      });

      // Refresh AOS animations
      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    });
  });

});
