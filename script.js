'use strict';

const controlBtn = document.querySelector('#controls');
const contentDiv = document.querySelector('#content');
const preloader = document.querySelector('#preloader');
const resStatus = document.querySelector('#res-status');

controlBtn.addEventListener('click', e => getPersonsData(e));

function getPersonsData(e) {
    if (e.target && e.target.id === 'fetch-btn') {
        resStatus.innerHTML = '';
        showPreloader();

        fetch('https://randomuser.me/api/?results=4')
            .then(res => res.json())
            .then(data => {
                hidePreloader();
                resStatus.textContent = 'Success!';

                const personWrapper = document.createElement('div');
                personWrapper.classList.add('person-wrapper');

                data.results.forEach(personData => {
                    const {
                        picture: { large },
                        name: { first, last },
                        cell,
                        location: { city, country }
                    } = personData;

                    const person = document.createElement('div');
                    person.classList.add('person');

                    person.innerHTML = `
                        <img src="${large}" alt="Person photo" class="avatar">
                        <p><strong>Name:</strong> ${first} ${last}</p>
                        <p><strong>Cell:</strong> ${cell}</p>
                        <p><strong>City:</strong> ${city}</p>
                        <p><strong>Country:</strong> ${country}</p>
                    `;

                    personWrapper.append(person);
                });

                contentDiv.innerHTML = personWrapper.outerHTML;
            })
            .catch(err => {
                hidePreloader();
                resStatus.innerHTML = `
                    Something went wrong :(<br>
                    ${err}
                `;
            });
    }
}

function showPreloader() {
    preloader.classList.add('show');
}

function hidePreloader() {
    preloader.classList.remove('show');
}
