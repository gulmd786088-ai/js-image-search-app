const accessKey = "wuVcmjyILwDqzy29IR5APBtauq0l_v2vKdErKKloZ5E";
const secretKey = "x-LAgt39AqnrTW40EG5ZGIzWurT62eobVH_Rm13uPVM";
const formEl = document.querySelector("form");
const searchInputEl = document.querySelector(".search-input");
const searchResultsEl = document.querySelector(".search-results");
const showMoreBtn = document.querySelector(".show-more");
let page = 1;
const searchImages = async (inputData) =>{
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    const response = await fetch(url);
    const data = await response.json();
    if(page === 1)
    {
        searchResultsEl.innerHTML = "";
    }
    const results = data.results;
    results.map((item,index)=>{
        searchResultsEl.innerHTML += `
        <div class="search-result">
            <img src="${item.urls.small}" alt="">
            <a href="${item.links.html}" target="_blank">
            ${item.alt_description}
            </a>
        </div>
        `;
    });

    page++;

    if(page > 1)
    {
        showMoreBtn.style.display = "block";
    }
}

formEl.onsubmit = (e) =>{
    e.preventDefault();
    page = 1;
    const inputData = searchInputEl.value;
    searchImages(inputData);
}

showMoreBtn.onclick = () =>{
    const inputData = searchInputEl.value;
    searchImages(inputData);
}