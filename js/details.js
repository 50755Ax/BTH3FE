let images = document.querySelectorAll('.thumbs img');
for (let im of images) {
    im.addEventListener('click', function () {
        let src = this.getAttribute('src');
        let main = document.querySelector('.main img');
        main.src = this.src;
    });

    function addComment() {
        if (confirm("Them binh luan?") === true) {
            let c = document.getElementById('comment-content')
            
            let h = `
                <li class="comment flex">
                <div class="col10">
                    <img src="images/copy.webp" alt="">
                </div>
                <div class="col90">
                    <h4>${c.value}</h4>
                    <p>${new Date()}</p>
                </div>
            </li>
            `;
            let parent = document.querySelector('.comment-list');
            parent.innerHTML += h;
        }
    }
}