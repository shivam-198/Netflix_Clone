// document.querySelectorAll('.headng-format').forEach(button => {
//   button.addEventListener('click', () => {
//     const item = button.parentElement;

//     item.classList.toggle('active');
//   });
// });
document.querySelectorAll('.Questions-box').forEach(button => {
  button.addEventListener('click', () => {
    const faqItem = button.closest('.headng-format');

    // Toggle this one
    faqItem.classList.toggle('active');

    // Optionally: close others (accordion behavior)
    document.querySelectorAll('.headng-format').forEach(item => {
      if (item !== faqItem) item.classList.remove('active');
    });
  });
});
