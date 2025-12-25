document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('followBtn');
  btn.addEventListener('click', function(){
    btn.classList.toggle('following');
    if(btn.classList.contains('following')){
      btn.querySelector('.text').textContent = 'Following';
      btn.querySelector('.plus').textContent = '✓';
    } else {
      btn.querySelector('.text').textContent = 'Follow';
      btn.querySelector('.plus').textContent = '＋';
    }
  });
});
