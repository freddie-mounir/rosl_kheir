
const listEl = document.queryselector('#address');

fetch('/address.json')
    .then(res => res.json)
    .then (data => {
        data.forEach(post => {
            listEl.insertAdjacentHTML('beforeend', <li>${post.address}</li>)
        })
    })

