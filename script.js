let leaveData = [];

function applyLeave(){

    let name = document.getElementById("empName").value;
    let type = document.getElementById("leaveType").value;
    let start = document.getElementById("startDate").value;
    let end = document.getElementById("endDate").value;

    if(name === "" || start === "" || end === ""){
        alert("Fill all fields");
        return;
    }

    let statusList = ["Pending","Approved","Rejected"];

    let status =
    statusList[Math.floor(Math.random()*3)];

    leaveData.push({
        name,
        type,
        start,
        end,
        status
    });

    displayData();
}

function displayData(){

    let table =
    document.getElementById("leaveTable");

    table.innerHTML = "";

    leaveData.forEach(item => {

        table.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>${item.type}</td>
            <td>${item.start}</td>
            <td>${item.end}</td>
            <td class="${item.status.toLowerCase()}">
                ${item.status}
            </td>
        </tr>
        `;
    });
}

function filterEmployee(){

    let search =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("#leaveTable tr");

    rows.forEach(row => {

        let name =
        row.cells[0].textContent.toLowerCase();

        row.style.display =
        name.includes(search) ? "" : "none";
    });
}