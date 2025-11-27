const searchInput = document.getElementById('search');
const searchButton = document.getElementById('search-btn');
const autocompleteList = document.getElementById('autocomplete-list');
const container = document.getElementById('dynamicVendingMachineDataList');

let vendingMachineArray = []; 

function setupAutocomplete(vendingMachineArray) {
    const schoolNames = [...new Set(vendingMachineArray.map(machine => machine.school))];


    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        autocompleteList.innerHTML = '';
        if (query) {
            const filteredSchools = schoolNames.filter(name => {
                return name.toLowerCase().split(' ').some(word => word.startsWith(query));
            });
            filteredSchools.forEach(school => {
                const li = document.createElement('li');
                li.textContent = school;
                li.addEventListener('click', () => {
                    searchInput.value = school; 
                    autocompleteList.innerHTML = '';
                    scrollToSection(school);
                });
                autocompleteList.appendChild(li);
            });
        }
    });

    searchButton.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
            scrollToSection(query);
        }
    });
}


function scrollToSection(schoolName) {
    const schoolSections = container.getElementsByClassName('school-section');
    for (const section of schoolSections) {
        const header = section.querySelector('.school-title');
        if (header && header.textContent.toLowerCase() === schoolName.toLowerCase()) {
            section.scrollIntoView({ behavior: 'smooth' });
            header.style.backgroundColor = '#ffe6e6';
            setTimeout(() => header.style.backgroundColor = '', 2000);
            break;
        }
    }
}

function loadVendingMachineData() {
    fetch('/vending_machine', {
        method: 'GET',
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error('Error fetching vending machine data.');
            }
            return response.json();
        })
        .then((data) => {
            insertDynamicVendingMachines(data);
        })
        .catch((error) => {
            console.error('Error:', error);
        });
}
//dynamic vending machine for 1st page
function insertDynamicVendingMachines(vendingMachineArray) {
    const container = document.getElementById('dynamicVendingMachineDataList');
    container.innerHTML = ''; 
    const groupedBySchool = vendingMachineArray.reduce((groups, machine) => {
        if (!groups[machine.school]) {
            groups[machine.school] = [];
        }
        groups[machine.school].push(machine);
        return groups;
    }, {});

    for (const [school, machines] of Object.entries(groupedBySchool)) {
        const schoolSection = document.createElement('div');
        schoolSection.classList.add('school-section');

        const schoolHeader = document.createElement('h2');
        schoolHeader.classList.add('school-title');
        schoolHeader.textContent = school;

        const machineRow = document.createElement('div');
        machineRow.classList.add('row');

        machines.forEach((machine) => {
            const card = document.createElement('div');
            card.classList.add('vending-machine-card');

            const background = document.createElement('div');
            background.classList.add('vending-machine-image');


            const itemImages = machine.item_images ? machine.item_images.split(',') : [];
            const itemDetails = machine.item_details ? machine.item_details.split(',') : [];
            const parsedItems = itemDetails.map((detail, index) => {
                const [id, availability] = detail.split(':');
                return {
                    id: parseInt(id, 10),
                    availability: parseInt(availability, 10),
                    image: itemImages[index]
                };
            });

            let index = 0;
            parsedItems.forEach((item) => {
                if (item.availability === 1) {
                    const itemImage = document.createElement('img');
                    itemImage.src = item.image;
                    itemImage.alt = 'Item Image';
                    itemImage.classList.add('vending-item-image');

                    const row = Math.floor(index / 5);
                    const col = index % 5;
                    itemImage.style.top = `${39 + row * (25 + 10)}px`;
                    itemImage.style.left = `${29 + col * (40 + 3)}px`;

                    background.appendChild(itemImage);
                    index++;
                }
            });


            const info = document.createElement('div');
            info.classList.add('vending-machine-info');
            info.innerHTML = `
                <h4>${machine.vendor_name}</h4>
                <p>Block: ${machine.block}, Floor: ${machine.floor}</p>
                <p>Payment Methods: ${machine.payment_methods || 'Not Available'}</p>
                <a href="vending_machine_items.html?id=${machine.vending_machine_id}" class="view-items-link">View Items</a>
            `;


            card.appendChild(background);
            card.appendChild(info);
            machineRow.appendChild(card);
        });

        schoolSection.appendChild(schoolHeader);
        schoolSection.appendChild(machineRow);
        container.appendChild(schoolSection);

        setupAutocomplete(vendingMachineArray);
    }
}



//get modal element
var modal = document.getElementById('addModal');
//get open modal button
var addItemBtn = document.getElementById('addItemBtn');
//get close button
var closeBtn  = document.getElementsByClassName('closeBtn')[0];
//listen for click
addItemBtn.addEventListener('click',openModal);
closeBtn.addEventListener('click',closeModal);
window.addEventListener('click',clickOutside)
function openModal(){
    modal.style.display='block'
}
function closeModal(){
    modal.style.display = 'none'
}
function clickOutside(e){
    if(e.target == modal){
        modal.style.display = 'none';
    }
}

//left section
function loadSingleVendingMachine() {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const api_url = `/vending_machine/${id}`; 

    fetch('/vending_machine/'+id, {
        method: 'GET',
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error('Error: Failed to fetch vending machine details.');
            }
            return response.json();
        })
        .then((data) => {
            if (data.length > 0) {
                renderSingleVendingMachine(data[0]);
            } else {
                console.error('No vending machine found for the provided ID.');
            }
        })
        .catch((error) => {
            console.error('Error:', error); // Log errors
        });
}




function renderSingleVendingMachine(machine) {
    const container = document.getElementById('dynamicVendingMachineDataList');
    container.innerHTML = '';

    const vendingMachineDisplay = document.createElement('div');
    vendingMachineDisplay.classList.add('vending-machine-display');

    const vendingMachineBg = document.createElement('div');
    vendingMachineBg.classList.add('vending-machine-bg');

    const itemImages = machine.item_images ? machine.item_images.split(',') : [];
    itemImages.slice(0, 40).forEach((image, index) => {
        const itemImage = document.createElement('img');
        itemImage.src = `${image.trim()}`;
        itemImage.alt = 'Item Image';
        itemImage.classList.add('vending-item-image');

        const row = Math.floor(index / 5);
        const col = index % 5;
        itemImage.style.top = `${55 + row * (25 + 10)}px`;
        itemImage.style.left = `${28 + col * (40 + 3)}px`;

        vendingMachineBg.appendChild(itemImage);
    });

    const machineInfo = document.createElement('div');
    machineInfo.classList.add('vending-machine-info');
    machineInfo.innerHTML = `
        <h4>${machine.vendor_name}</h4>
        <p>Block: ${machine.block}, Floor: ${machine.floor}</p>
        <p>Payment Methods: ${machine.payment_methods || 'Not Available'}</p>
    `;

    vendingMachineDisplay.appendChild(vendingMachineBg);
    vendingMachineDisplay.appendChild(machineInfo);

    container.appendChild(vendingMachineDisplay);
}

//right section
function loadVendingMachineItems() {
    const params = new URLSearchParams(location.search); 
    const id = params.get("id"); 
    const api_url = `/vending_machine/${id}/items`; 

    fetch(api_url, {
        method: 'GET',
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error('Error: Failed to fetch vending machine items.');
            }
            return response.json();
        })
        .then((data) => {
            renderVendingMachineItems(data); 
        })
        .catch((error) => {
            console.error('Error:', error); 
        });
}


function renderVendingMachineItems(items) {
    const vendingMachineBg = document.querySelector('.vending-machine-bg');
    const itemListContainer = document.getElementById('itemListContainer');

    vendingMachineBg.innerHTML = ''; 
    itemListContainer.innerHTML = '';

    const availableItems = items.filter(item => item.availability === 1);

    availableItems.forEach((item, index) => {
        const itemImage = document.createElement('img');
        itemImage.src = item.item_image;
        itemImage.alt = item.item_name;
        itemImage.classList.add('vending-item-image');

        const row = Math.floor(index / 5); 
        const col = index % 5;
        itemImage.style.top = `${55 + row * (25 + 10)}px`;
        itemImage.style.left = `${28 + col * (40 + 3)}px`;

        vendingMachineBg.appendChild(itemImage);
    });

    items.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.classList.add('item-row');
        itemRow.innerHTML = `
            <img src="${item.item_image}" alt="${item.item_name}" class="item-image">
            <span class="item-name">${item.item_name}</span>
            <span class="item-cost">$${item.item_cost}</span>
            <span class="item-quantity">${item.item_quantity} in stock</span>
            <span class="item-availability" style="color: ${item.availability ? 'green' : 'red'};">${item.availability ? '✔ Available' : '✖ Unavailable'}</span>
            <button id="updateItemBtn" class="update-btn" onclick="populateModal(${item.item_id})"><i class="fa fa-edit"></i></button>
            <button class="delete-btn" onclick="deleteItem(${item.item_id})"><i class="fa fa-trash"></i></button>
        `;
        itemListContainer.appendChild(itemRow);
    });
}

//add item
function addVendingMachineData(){
    const urlParams = new URLSearchParams(window.location.search);
    const vendingMachineId = urlParams.get('id');
    var formElement = document.getElementById('insertForm');
    var formData = new FormData(formElement);
    var vendingMachineData = Object.fromEntries(formData.entries());

    vendingMachineData.item_quantity = validateItemData(
        vendingMachineData.availability,
        parseInt(vendingMachineData.item_quantity, 10)
    );

    vendingMachineData.vending_machine_id = vendingMachineId;
    var jsonString = JSON.stringify(vendingMachineData)
    fetch("/items",{
        method:"POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: jsonString,
    })
    .then(response => {
        if (!response.ok){
            throw new Error('Error: The response was not ok, checks logs for error message.');
        }
        response.json()})
    .then(data =>{
        location.reload();
    })
    .catch(error =>{
        console.error('Error:', error);
    });
}

function deleteItem(itemId) {
    if (confirm('Are you sure you want to delete this item?')) {
        fetch(`/items/${itemId}`, {
            method: 'DELETE',
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to delete item.');
            }
            return response.text();
        })
        .then(message => {
            alert(message); 
            loadVendingMachineItems();

        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error deleting item. Please try again.');
        });
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const updateModal = document.getElementById('updateModal');
    const closeUpdateBtn = document.querySelector('.closeUpdateBtn');

    if (updateModal && closeUpdateBtn) {

        closeUpdateBtn.addEventListener('click', () => {
            updateModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === updateModal) {
                updateModal.style.display = 'none';
            }
        });

        console.log('Event listeners attached successfully.');
    } else {
        console.error('Modal or close button not found in the DOM.');
    }
});





function populateModal(itemId) {
    fetch(`/items/${itemId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Error: The response was not ok. Check logs for details.");
            }
            return response.json()
        })
        .then(item => {

            console.log("Fetched item:", item);
            document.getElementById("image_url_update").value = item.item_image;
            document.getElementById("item_name_update").value = item.item_name;
            document.getElementById("item_price_update").value = item.item_cost;
            document.getElementById("item_quantity_update").value = item.item_quantity;
            document.getElementById("availability_update").value = item.availability;
            document.getElementById("updateImagePreview").src = item.item_image;
            document.getElementById("updateModal").setAttribute("data-item-id", itemId);
            document.getElementById("updateModal").style.display = "block";
        })
        .catch(error => {
            console.error("Error fetching item details:", error);
        });

}

document.addEventListener('DOMContentLoaded', () => {
    const addImageInput = document.getElementById('image_url_add');
    if (addImageInput) {
        addImageInput.addEventListener('input', (e) => {
            addImagePreview(e.target.value);
        });
    }

    const updateImageInput = document.getElementById('image_url_update');
    if (updateImageInput) {
        updateImageInput.addEventListener('input', (e) => {
            updateImagePreview(e.target.value);
        });
    }
});



function addImagePreview(imageUrl) {
    const addImagePreview = document.getElementById("addImagePreview");
    addImagePreview.src = imageUrl || "./images/white.png";
}


function updateImagePreview(imageUrl) {
    const imagePreview = document.getElementById("updateImagePreview");
    imagePreview.src = imageUrl || "./images/white.png";
}


function updateItem(event) {
    event.preventDefault();
    const itemId = document.getElementById('updateModal').getAttribute('data-item-id'); // Get item_id from modal attribute

    const updatedData = {
        item_image: document.getElementById('image_url_update').value,
        item_name: document.getElementById('item_name_update').value,
        item_cost: parseFloat(document.getElementById('item_price_update').value),
        item_quantity: parseInt(
            document.getElementById('item_quantity_update').value,
            10
        ),
        availability: parseInt(
            document.getElementById('availability_update').value,
            10
        ),
    };
    updatedData.item_quantity = validateItemData(
        updatedData.availability,
        updatedData.item_quantity
    );

    fetch(`/items/${itemId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to update item');
            }
            return response.text();
        })
        .then(data => {
            alert(data.message || 'Update successful');
            document.getElementById('updateModal').style.display = 'none'; 
            loadVendingMachineItems(); 
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error updating item. Please try again.');
        });
}





function validateItemData(availability, quantity) {
    if (parseInt(availability) === 0) {
        return 0;
    }

    if (parseInt(availability) === 1 && quantity <= 0) {
        alert("Quantity must be greater than 0 when item is available.");
        throw new Error("Invalid Quantity");
    }

    return quantity;
}
function handleAvailabilityChange(availability, quantityFieldId) {
    const quantityField = document.getElementById(quantityFieldId);

    if (parseInt(availability, 10) === 0) {
        quantityField.value = 0;
        quantityField.disabled = true;
    } else {
        quantityField.disabled = false; 
        
    }
}
