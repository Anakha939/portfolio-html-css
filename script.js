function scrollToTarget() {
    const targetElement = document.getElementById('target-section');
    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth', 
            block: 'start'      
        });
    }
}
