const API_URL = "https://jsonplaceholder.typicode.com/users";

const contactList = document.getElementById("contactList");
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const idInput = document.getElementById("contactId");
const searchInput = document.getElementById("search");

let contacts = [];

/* Fetch contacts */
async function fetchContacts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to fetch data");
        contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        alert(error.message);
    }
}

/* Display contacts */
function displayContacts(data) {
    contactList.innerHTML = "";
    data.forEach(contact => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${contact.name}</strong><br>
            📞 ${contact.phone}
            <div class="actions">
                <button onclick="editContact(${contact.id})">Edit</button>
                <button onclick="deleteContact(${contact.id})">Delete</button>
            </div>
        `;
        contactList.appendChild(li);
    });
}

/* Add or Update contact */
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !phone) {
        alert("All fields are required");
        return;
    }

    try {
        if (idInput.value) {
            // Update
            await fetch(`${API_URL}/${idInput.value}`, {
                method: "PUT",
                body: JSON.stringify({ name, phone }),
                headers: { "Content-Type": "application/json" }
            });
        } else {
            // Add
            await fetch(API_URL, {
                method: "POST",
                body: JSON.stringify({ name, phone }),
                headers: { "Content-Type": "application/json" }
            });
        }
        form.reset();
        idInput.value = "";
        fetchContacts();
    } catch {
        alert("Error saving contact");
    }
});

/* Edit contact */
function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    nameInput.value = contact.name;
    phoneInput.value = contact.phone;
    idInput.value = id;
}

/* Delete contact */
async function deleteContact(id) {
    if (!confirm("Delete this contact?")) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        fetchContacts();
    } catch {
        alert("Error deleting contact");
    }
}

/* Search */
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(value) ||
        contact.phone.includes(value)
    );
    displayContacts(filtered);
});

/* Load contacts */
fetchContacts();