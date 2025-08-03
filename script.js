document.addEventListener('DOMContentLoaded', function() {
    const collapsibleHeaders = document.querySelectorAll('.collapsible-header');

    collapsibleHeaders.forEach(header => {
        const contentId = header.dataset.toggle;
        const content = document.getElementById(contentId);

        if (content) {
            content.classList.add('hidden');
        }

        header.addEventListener('click', function() {
            if (content) {
                content.classList.toggle('hidden');
                header.classList.toggle('open');
            }
        });
    });
});