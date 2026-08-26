
function togglePassword(inputId, iconId) {

    const password = document.getElementById(inputId);
    const icon = document.getElementById(iconId);

    if (!password) {
        return;
    }

    if (password.type === "password") {

        password.type = "text";

        if (icon) {
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");
        }

    } else {

        password.type = "password";

        if (icon) {
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");
        }
    }
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
    document.getElementById("email").value.trim();

const password =
    document.getElementById("password").value;

const error =
    document.getElementById("errorMessage");
        error.textContent = "";


        
        const savedUser =
            JSON.parse(
                localStorage.getItem("aiteUser")
            );


    
        if (!savedUser) {

            error.textContent =
                "No account found. Please sign up first.";

            return;
        }


        
        if (
            email.toLowerCase() ===
            savedUser.email.toLowerCase()
            &&
            password === savedUser.password
        ) {

          
            const studentInfo =
                JSON.parse(
                    localStorage.getItem("studentInfo")
                );


            if (!studentInfo) {

                error.textContent =
                    "Please complete your student registration first.";

                return;
            }


         
            localStorage.setItem(
                "isLoggedIn",
                "true"
            );


            window.location.href =
                "dashboard.html";

        } else {

            error.textContent =
                "Incorrect email or password.";
        }

    });

}


const signupForm =
    document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("signupName")
                .value.trim();

        const email =
            document.getElementById("signupEmail")
                .value.trim();

        const password =
            document.getElementById("signupPassword")
                .value;

        const confirmPassword =
            document.getElementById("confirmPassword")
                .value;

        const error =
            document.getElementById("signupError");

        error.textContent = "";


        
        if (password.length < 6) {

            error.textContent =
                "Password must be at least 6 characters.";

            return;
        }


       
        if (password !== confirmPassword) {

            error.textContent =
                "Passwords do not match.";

            return;
        }


        // Check existing account
        const existingUser =
            JSON.parse(
                localStorage.getItem("aiteUser")
            );


        if (
            existingUser &&
            existingUser.email.toLowerCase() ===
            email.toLowerCase()
        ) {

            error.textContent =
                "An account with this email already exists.";

            return;
        }


       
        const user = {

            name: name,

            email: email,

            password: password

        };


      
        localStorage.setItem(
            "aiteUser",
            JSON.stringify(user)
        );


      
        localStorage.removeItem(
            "selectedStudentID"
        );

        localStorage.removeItem(
            "studentInfo"
        );


        alert(
            "Account created successfully!"
        );


        window.location.href =
            "student-id.html";

    });

}


const studentIdForm =
    document.getElementById("studentIdForm");

if (studentIdForm) {

    const idContainer =
        document.getElementById("idContainer");

    const studentIdError =
        document.getElementById("studentIdError");

    const studentIdInput =
        document.getElementById("selectedStudentID");

    const studentIDs = [

        "0001",
        "0002",
        "0003",
        "0004",
        "0005",
        "0006",
        "0007",
        "0008",
        "0009",
        "0010",
        "0011",
        "0012",
        "0013",
        "0014",
        "0015",
        "0016",
        "0017",
        "0018",
        "0019",
        "0020",
        "0021",
        "0022",
        "0023",
        "0024",
        "0025",
        "0026",
        "0027",
        "0028",
        "0029",
        "0030"

    ];

    let registeredIDs =
        JSON.parse(
            localStorage.getItem(
                "registeredStudentIDs"
            )
        ) || [];


    // Create buttons
    studentIDs.forEach(function(id) {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "student-id-button";

        button.textContent = id;


        // ID already taken
        if (registeredIDs.includes(id)) {

            button.disabled = true;

            button.classList.add(
                "id-taken"
            );

            button.textContent =
                id + " - TAKEN";

        } else {

            button.addEventListener(
                "click",
                function() {

                    document
                        .querySelectorAll(
                            ".student-id-button"
                        )
                        .forEach(function(btn) {

                            btn.classList.remove(
                                "selected-id"
                            );

                        });

                    button.classList.add(
                        "selected-id"
                    );

                    studentIdInput.value = id;

                    studentIdError.textContent = "";

                }
            );

        }


        idContainer.appendChild(button);

    });


    // Continue
    studentIdForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const selectedID =
                studentIdInput.value;


            if (!selectedID) {

                studentIdError.textContent =
                    "Please select a Student ID.";

                return;
            }


          
            registeredIDs = JSON.parse(
                    localStorage.getItem(
                        "registeredStudentIDs"
                    )
                ) || [];


            if (
                registeredIDs.includes(selectedID)
            ) {

                studentIdError.textContent =
                    "This Student ID is already taken."; return;
            }


         
            localStorage.setItem(
                "selectedStudentID",
                selectedID
            );


            window.location.href =
                "student-info.html";

        }
    );

}





const studentInfoForm =
    document.getElementById("studentInfoForm");

if (studentInfoForm) {

    const savedUser =
        JSON.parse(
            localStorage.getItem("aiteUser")
        );

    const selectedID =
        localStorage.getItem(
            "selectedStudentID"
        );


    if (!savedUser || !selectedID) {

        alert(
            "Please complete registration first."
        );

        window.location.href =
            "index.html";

    } else {

      
        document.getElementById(
            "studentID"
        ).value = selectedID;


        document.getElementById(
            "studentName"
        ).value = savedUser.name;


        document.getElementById(
            "studentEmail"
        ).value = savedUser.email;

    }


   
    studentInfoForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const course =
                document
                    .getElementById("elective")
                    .value.trim();


            const yearLevel =
                document
                    .getElementById("yearLevel")
                    .value;


            const section =
                document
                    .getElementById("section")
                    .value.trim();


            const contact =
                document
                    .getElementById("contact")
                    .value.trim();


            const error =
                document.getElementById(
                    "infoError"
                );

            error.textContent = "";


            // Validation
            if (
                course === "" ||
                yearLevel === "" ||
                section === "" ||
                contact === ""
            ) {

                error.textContent =
                    "Please complete all student information.";

                return;
            }


           
            const studentInfo = {
studentID: selectedID, name: savedUser.name, email: savedUser.email, course: course, yearLevel: yearLevel, section: section, contact: contact

            };


          
            localStorage.setItem(
                "studentInfo",
                JSON.stringify(studentInfo)
            );



            let allStudents =
                JSON.parse(
                    localStorage.getItem("allStudents")
                ) || {};

            allStudents[selectedID] = studentInfo;

            localStorage.setItem(
                "allStudents",
                JSON.stringify(allStudents)
            );


        
            let registeredIDs =
                JSON.parse(
                    localStorage.getItem(
                        "registeredStudentIDs"
                    )
                ) || [];


         
            if (
                !registeredIDs.includes(selectedID)
            ) {

                registeredIDs.push(
                    selectedID
                );

            }


        
            localStorage.setItem(
                "registeredStudentIDs",
                JSON.stringify(
                    registeredIDs
                )
            );


            localStorage.setItem(
                "isLoggedIn",
                "true"
            );


            alert(
                "Registration completed successfully!"
            );


           
            window.location.href =
                "dashboard.html";

        }
    );

}


if (document.getElementById("studentNameDisplay")) {

const isLoggedIn =
    localStorage.getItem("isLoggedIn");


if (isLoggedIn !== "true") {

    window.location.href =
        "login.html";

}


let studentInfo =
    JSON.parse(
        localStorage.getItem("studentInfo")
    );


const totalTuition = 20000;
const firstSemFee = 10000;
const secondSemFee = 10000;


let lastReceiptId = null;



function paymentsKey() {

    return "payments_" + studentInfo.studentID;
}


function loadPayments() {

    return JSON.parse(
        localStorage.getItem(paymentsKey())
    ) || [];

}


function savePayments(payments) {

    localStorage.setItem(
        paymentsKey(),
        JSON.stringify(payments)
    );

}
function getTotalPaid() {

    return loadPayments().reduce(
        function(sum, p) {
            return sum + p.amount;
        },
        0
    );

}

function formatCurrency(amount) {

    return "₱" + amount.toLocaleString(
        undefined,
        { maximumFractionDigits: 2 }
    );

}


function renderStudentInfo() {

    if (!studentInfo) {
        return;
    }

    document.getElementById(
        "studentNameDisplay"
    ).textContent =
        studentInfo.name;


    document.getElementById(
        "welcomeStudent"
    ).textContent =
        studentInfo.name;


    document.getElementById(
        "studentID"
    ).textContent =
        studentInfo.studentID;


    document.getElementById(
        "studentCourse"
    ).textContent =
        studentInfo.course;

    document.getElementById(
        "studentYear"
    ).textContent =
        studentInfo.yearLevel;

    document.getElementById(
        "studentSection"
    ).textContent =
        studentInfo.section;

}


function renderTuitionSummary() {

    const paidAmount = getTotalPaid();

    const remainingBalance =
        Math.max(totalTuition - paidAmount, 0);


    document.getElementById(
        "paidAmount"
    ).textContent =
        formatCurrency(paidAmount);


    document.getElementById(
        "remainingBalance"
    ).textContent =
        formatCurrency(remainingBalance);


    document.getElementById(
        "paymentInfoPaid"
    ).textContent =
        formatCurrency(paidAmount);


    document.getElementById(
        "paymentInfoBalance"
    ).textContent =
        formatCurrency(remainingBalance);


    const modalBalance =
        document.getElementById("modalBalance");

    if (modalBalance) {

        modalBalance.textContent =
            formatCurrency(remainingBalance);

    }


    const percentage =
        totalTuition === 0 ?
            0 :
            Math.min(
                (paidAmount / totalTuition) * 100,
                100
            );


    const progress =
        document.getElementById("progressCircle");


    if (progress) {

        progress.style.background =
            `conic-gradient(
                #7f20ce ${percentage * 3.6}deg,
                #eadcf2 ${percentage * 3.6}deg
            )`;

    }


    document.getElementById(
        "progressPercent"
    ).textContent =
        Math.round(percentage) + "%";


    const statusTitle =
        document.getElementById("paymentStatusTitle");


    if (paidAmount <= 0) {

        statusTitle.textContent =
            "No Payment Recorded";

    } else if (remainingBalance <= 0) {

        statusTitle.textContent =
            "Fully Paid";

    } else {

        statusTitle.textContent =
            "Partially Paid";

    }


    
    const firstSemPaid =
        Math.min(paidAmount, firstSemFee);

    const secondSemPaid =
        Math.min(
            Math.max(paidAmount - firstSemFee, 0),
            secondSemFee
        );


    setSemesterStatus(
        "firstSemStatus",
        firstSemPaid,
        firstSemFee
    );

    setSemesterStatus(
        "secondSemStatus",
        secondSemPaid,
        secondSemFee
    );

}


function setSemesterStatus(elementId, paid, fee) {

    const el =
        document.getElementById(elementId);

    if (!el) {
        return;
    }


    el.classList.remove(
        "paid",
        "partial",
        "unpaid"
    );


    if (paid >= fee) {

        el.textContent = "Paid";

        el.classList.add("paid");

    } else if (paid > 0) {

        el.textContent = "Partial";

        el.classList.add("partial");

    } else {

        el.textContent = "Unpaid";

        el.classList.add("unpaid");

    }

}


function renderReceipts() {

    const payments = loadPayments();

    const list =
        document.getElementById("receiptList");


    if (payments.length === 0) {

        list.innerHTML =
            `<div class="empty-state">
                <i class="fa-solid fa-file-invoice"></i>
                No receipts yet. Make a payment to see it here.
            </div>`;

        return;

    }


    const sorted =
        payments.slice().sort(function(a, b) {
            return b.id - a.id;
        });


    list.innerHTML =
        sorted.map(function(p) {

            return `
                <div class="receipt-item">

                    <div class="receipt-icon">
                        <i class="fa-solid fa-receipt"></i>
                    </div>

                    <div class="receipt-main">
                        <h3>${p.method} Payment</h3>
                        <p>${p.dateDisplay} • Ref# ${p.id}</p>
                    </div>

                    <div class="receipt-amount">
                        ${formatCurrency(p.amount)}
                    </div>

                    <button
                        type="button"
                        class="receipt-view-btn"
                        onclick="viewReceipt(${p.id})">
                        <i class="fa-solid fa-eye"></i>
                        View
                    </button>

                </div>
            `;

        }).join("");

}




function openPaymentModal() {

    document.getElementById(
        "paymentFormView"
    ).style.display = "block";

    document.getElementById(
        "paymentSuccessView"
    ).style.display = "none";


    document.getElementById(
        "paymentForm"
    ).reset();


    document.getElementById(
        "paymentError"
    ).textContent = "";


    document
        .querySelectorAll(".pay-option")
        .forEach(function(btn) {
            btn.classList.remove("active");
        });

    document
        .querySelector('.pay-option[data-type="custom"]')
        .classList.add("active");


    renderTuitionSummary();


    document.getElementById(
        "paymentModalOverlay"
    ).classList.add("active");

}


function closePaymentModal() {

    document.getElementById(
        "paymentModalOverlay"
    ).classList.remove("active");

}


document
    .querySelectorAll(".pay-option")
    .forEach(function(btn) {

        btn.addEventListener("click", function() {

            document
                .querySelectorAll(".pay-option")
                .forEach(function(b) {
                    b.classList.remove("active");
                });

            btn.classList.add("active");


            const remainingBalance =
                Math.max(
                    totalTuition - getTotalPaid(),
                    0
                );

            const type =
                btn.getAttribute("data-type");

            const amountInput =
                document.getElementById("paymentAmount");


            if (type === "full") {

                amountInput.value =
                    remainingBalance;

            } else if (type === "half") {

                amountInput.value =
                    (remainingBalance / 2).toFixed(2);

            } else {

                amountInput.value = "";
                amountInput.focus();

            }

        });

    });


const paymentForm =
    document.getElementById("paymentForm");


if (paymentForm) {

    paymentForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const amount =
                parseFloat(
                    document.getElementById(
                        "paymentAmount"
                    ).value
                );

            const method =
                document.getElementById(
                    "paymentMethod"
                ).value;

            const note =
                document.getElementById(
                    "paymentNote"
                ).value.trim();

            const error =
                document.getElementById(
                    "paymentError"
                );

            error.textContent = "";


            const remainingBalance =
                Math.max(
                    totalTuition - getTotalPaid(),
                    0
                );


            if (!amount || amount <= 0) {

                error.textContent =
                    "Please enter a valid amount.";

                return;

            }


            if (amount > remainingBalance) {

                error.textContent =
                    "Amount cannot exceed the remaining balance of " +
                    formatCurrency(remainingBalance) +
                    ".";

                return;

            }


            if (!method) {

                error.textContent =
                    "Please select a payment method.";

                return;

            }


            const payments = loadPayments();

            const newBalanceAfter =
                remainingBalance - amount;

            const now = new Date();

            const payment = {

                id: Date.now(),

                amount: amount,

                method: method,

                note: note || "-",

                date: now.toISOString(),

                dateDisplay:
                    now.toLocaleDateString(
                        undefined,
                        {
                            year: "numeric",
                            month: "short",
                            day: "numeric"
                        }
                    ) +
                    " " +
                    now.toLocaleTimeString(
                        undefined,
                        {
                            hour: "2-digit",
                            minute: "2-digit"
                        }
                    ),

                balanceAfter: newBalanceAfter

            };


            payments.push(payment);

            savePayments(payments);


            lastReceiptId = payment.id;


            renderTuitionSummary();

            renderReceipts();


            document.getElementById(
                "paymentFormView"
            ).style.display = "none";


            document.getElementById(
                "paymentSuccessView"
            ).style.display = "block";


            document.getElementById(
                "paymentSuccessText"
            ).textContent =
                "You paid " +
                formatCurrency(amount) +
                ". Remaining balance is " +
                formatCurrency(newBalanceAfter) +
                ".";

        }
    );

}


function viewLatestReceipt() {

    if (lastReceiptId) {

        viewReceipt(lastReceiptId);

    }

}




function viewReceipt(id) {

    const payments = loadPayments();

    const payment =
        payments.find(function(p) {
            return p.id === id;
        });


    if (!payment) {
        return;
    }


    document.getElementById(
        "receiptAmount"
    ).textContent =
        formatCurrency(payment.amount);


    document.getElementById(
        "receiptNo"
    ).textContent =
        "AITE-" + payment.id;


    document.getElementById(
        "receiptDate"
    ).textContent =
        payment.dateDisplay;


    document.getElementById(
        "receiptStudentName"
    ).textContent =
        studentInfo.name;


    document.getElementById(
        "receiptStudentID"
    ).textContent =
        studentInfo.studentID;


    document.getElementById(
        "receiptMethod"
    ).textContent =
        payment.method;


    document.getElementById(
        "receiptNote"
    ).textContent =
        payment.note;


    document.getElementById(
        "receiptBalanceAfter"
    ).textContent =
        formatCurrency(payment.balanceAfter);


    closePaymentModal();


    document.getElementById(
        "receiptModalOverlay"
    ).classList.add("active");

}


function closeReceiptModal() {

    document.getElementById(
        "receiptModalOverlay"
    ).classList.remove("active");

}


function printReceipt() {

    document.body.classList.add("printing-receipt");

    window.print();

}


window.addEventListener("afterprint", function() {

    document.body.classList.remove("printing-receipt");

});




function openEditProfile() {

    document.getElementById(
        "editElective"
    ).value =
        studentInfo.course;


    document.getElementById(
        "editYearLevel"
    ).value =
        studentInfo.yearLevel;


    document.getElementById(
        "editSection"
    ).value =
        studentInfo.section;


    document.getElementById(
        "editContact"
    ).value =
        studentInfo.contact || "";


    document.getElementById(
        "editProfileError"
    ).textContent = "";


    document.getElementById(
        "editProfileOverlay"
    ).classList.add("active");

}


function closeEditProfile() {

    document.getElementById(
        "editProfileOverlay"
    ).classList.remove("active");

}


const editProfileForm =
    document.getElementById("editProfileForm");


if (editProfileForm) {

    editProfileForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const course =
                document.getElementById(
                    "editElective"
                ).value.trim();

            const yearLevel =
                document.getElementById(
                    "editYearLevel"
                ).value;

            const section =
                document.getElementById(
                    "editSection"
                ).value.trim();

            const contact =
                document.getElementById(
                    "editContact"
                ).value.trim();

            const error =
                document.getElementById(
                    "editProfileError"
                );

            error.textContent = "";


            if (
                course === "" ||
                yearLevel === "" ||
                section === "" ||
                contact === ""
            ) {

                error.textContent =
                    "Please complete all fields.";

                return;

            }


            studentInfo.course = course;
            studentInfo.yearLevel = yearLevel;
            studentInfo.section = section;
            studentInfo.contact = contact;


            localStorage.setItem(
                "studentInfo",
                JSON.stringify(studentInfo)
            );


            // Keep the shared student registry in sync too
            let allStudents =
                JSON.parse(
                    localStorage.getItem("allStudents")
                ) || {};

            allStudents[studentInfo.studentID] = studentInfo;

            localStorage.setItem(
                "allStudents",
                JSON.stringify(allStudents)
            );


            renderStudentInfo();

            closeEditProfile();

        }
    );

}


// Close modals when clicking outside the box

document
    .querySelectorAll(".modal-overlay")
    .forEach(function(overlay) {

        overlay.addEventListener(
            "click",
            function(event) {

                if (event.target === overlay) {

                    overlay.classList.remove("active");

                }

            }
        );

    });


// =====================================================
// INITIAL RENDER
// =====================================================

if (studentInfo) {

    renderStudentInfo();

    renderTuitionSummary();

    renderReceipts();

}


} // end dashboard-only block




function logout() {

    localStorage.removeItem(
        "isLoggedIn"
    );


    window.location.href =
        "login.html";

}


const ADMIN_CREDENTIALS = {
    email: "admin@gmail.com",
    password: "aite123456"
};


const adminLoginForm =
    document.getElementById("adminLoginForm");


if (adminLoginForm) {

    const ADMIN_TOTAL_TUITION = 20000;


    function showAdminDashboard() {

        document.getElementById(
            "adminLoginPage"
        ).style.display = "none";

        document.getElementById(
            "adminDashboardPage"
        ).style.display = "flex";

        renderAdminStudents();

    }


    function showAdminLogin() {

        document.getElementById(
            "adminDashboardPage"
        ).style.display = "none";

        document.getElementById(
            "adminLoginPage"
        ).style.display = "flex";

    }


    // Already logged in as admin
    if (
        localStorage.getItem("isAdminLoggedIn") === "true"
    ) {

        showAdminDashboard();

    }


    // -------------------------------------------------
    // ADMIN LOGIN
    // -------------------------------------------------

    adminLoginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const email =
                document.getElementById("adminEmail")
                    .value.trim();

            const password =
                document.getElementById("adminPassword")
                    .value;

            const error =
                document.getElementById("adminLoginError");

            error.textContent = "";


            if (
                email.toLowerCase() ===
                ADMIN_CREDENTIALS.email &&
                password === ADMIN_CREDENTIALS.password
            ) {

                localStorage.setItem(
                    "isAdminLoggedIn",
                    "true"
                );

                showAdminDashboard();

            } else {

                error.textContent =
                    "Incorrect admin email or password.";

            }

        }
    );


    // -------------------------------------------------
    // DATA HELPERS
    // -------------------------------------------------

    function getAdminStudents() {

        const allStudents =
            JSON.parse(
                localStorage.getItem("allStudents")
            ) || {};

        return Object.keys(allStudents)
            .map(function(id) {

                const info = allStudents[id];

                const payments =
                    JSON.parse(
                        localStorage.getItem(
                            "payments_" + id
                        )
                    ) || [];

                const totalPaid =
                    payments.reduce(
                        function(sum, p) {
                            return sum + p.amount;
                        },
                        0
                    );

                const balance =
                    Math.max(
                        ADMIN_TOTAL_TUITION - totalPaid,
                        0
                    );

                let status = "unpaid";

                if (totalPaid >= ADMIN_TOTAL_TUITION) {
                    status = "paid";
                } else if (totalPaid > 0) {
                    status = "partial";
                }

                return {
                    info: info,
                    payments: payments,
                    totalPaid: totalPaid,
                    balance: balance,
                    status: status
                };

            })
            .sort(function(a, b) {
                return a.info.studentID.localeCompare(
                    b.info.studentID
                );
            });

    }


    function formatAdminCurrency(amount) {

        return "₱" + amount.toLocaleString(
            undefined,
            { maximumFractionDigits: 2 }
        );

    }


    // -------------------------------------------------
    // RENDER STUDENTS TABLE
    // -------------------------------------------------

    function renderAdminStudents() {

        const searchInput =
            document.getElementById("adminSearchInput");

        const statusFilter =
            document.getElementById("adminStatusFilter");

        const search =
            (searchInput ? searchInput.value : "")
                .trim()
                .toLowerCase();

        const statusValue =
            statusFilter ? statusFilter.value : "";

        const students = getAdminStudents();


        const filtered = students.filter(function(s) {

            const matchesSearch =
                s.info.studentID.toLowerCase()
                    .includes(search) ||
                s.info.name.toLowerCase()
                    .includes(search) ||
                s.info.email.toLowerCase()
                    .includes(search);

            const matchesStatus =
                !statusValue ||
                s.status === statusValue;

            return matchesSearch && matchesStatus;

        });


        // Overview cards

        const totalCollected =
            students.reduce(
                function(sum, s) {
                    return sum + s.totalPaid;
                },
                0
            );

        const totalOutstanding =
            students.reduce(
                function(sum, s) {
                    return sum + s.balance;
                },
                0
            );

        document.getElementById(
            "adminTotalStudents"
        ).textContent = students.length;

        document.getElementById(
            "adminTotalCollected"
        ).textContent =
            formatAdminCurrency(totalCollected);

        document.getElementById(
            "adminTotalOutstanding"
        ).textContent =
            formatAdminCurrency(totalOutstanding);


        // Table rows

        const tbody =
            document.getElementById("adminStudentsBody");

        const emptyState =
            document.getElementById("adminEmptyState");

        tbody.innerHTML = "";


        if (filtered.length === 0) {

            emptyState.style.display = "block";

        } else {

            emptyState.style.display = "none";

            filtered.forEach(function(s) {

                const row =
                    document.createElement("tr");

                row.innerHTML =
                    "<td>" + s.info.studentID + "</td>" +
                    "<td>" + s.info.name + "</td>" +
                    "<td>" + s.info.course + "</td>" +
                    "<td>" + s.info.yearLevel + "</td>" +
                    "<td>" + s.info.section + "</td>" +
                    "<td>" + formatAdminCurrency(s.totalPaid) + "</td>" +
                    "<td>" + formatAdminCurrency(s.balance) + "</td>" +
                    "<td><span class='status-badge " + s.status + "'>" +
                        s.status + "</span></td>" +
                    "<td><button type='button' class='admin-view-btn' " +
                        "onclick=\"openAdminStudentModal('" + s.info.studentID + "')\">" +
                        "View</button></td>";

                tbody.appendChild(row);

            });

        }

    }


    if (document.getElementById("adminSearchInput")) {

        document.getElementById("adminSearchInput")
            .addEventListener("input", renderAdminStudents);

    }


    if (document.getElementById("adminStatusFilter")) {

        document.getElementById("adminStatusFilter")
            .addEventListener("change", renderAdminStudents);

    }


    // -------------------------------------------------
    // STUDENT PAYMENT DETAILS MODAL
    // -------------------------------------------------

    window.openAdminStudentModal = function(studentID) {

        const students = getAdminStudents();

        const student =
            students.find(function(s) {
                return s.info.studentID === studentID;
            });

        if (!student) {
            return;
        }


        document.getElementById(
            "adminModalStudentName"
        ).textContent =
            student.info.name;

        document.getElementById(
            "adminModalStudentMeta"
        ).textContent =
            student.info.studentID + " · " +
            student.info.course + " · " +
            student.info.yearLevel + " · " +
            student.info.section;

        document.getElementById(
            "adminModalPaidTotal"
        ).textContent =
            formatAdminCurrency(student.totalPaid) +
            " / " +
            formatAdminCurrency(ADMIN_TOTAL_TUITION);


        const list =
            document.getElementById("adminModalReceiptList");

        list.innerHTML = "";


        if (student.payments.length === 0) {

            list.innerHTML =
                "<p class='empty-state'>" +
                "<i class='fa-solid fa-receipt'></i>" +
                "No payments recorded yet.</p>";

        } else {

            student.payments
                .slice()
                .reverse()
                .forEach(function(p) {

                    const item =
                        document.createElement("div");

                    item.className = "receipt-item";

                    item.innerHTML =
                        "<div class='receipt-icon'>" +
                        "<i class='fa-solid fa-circle-check'></i></div>" +
                        "<div class='receipt-main'>" +
                        "<h3>" + p.method + "</h3>" +
                        "<p>" + p.dateDisplay + " · " + p.note + "</p>" +
                        "</div>" +
                        "<div class='receipt-amount'>" +
                        formatAdminCurrency(p.amount) +
                        "</div>";

                    list.appendChild(item);

                });

        }


        document.getElementById(
            "adminStudentModalOverlay"
        ).classList.add("active");

    };


    window.closeAdminStudentModal = function() {

        document.getElementById(
            "adminStudentModalOverlay"
        ).classList.remove("active");

    };


    // -------------------------------------------------
    // ADMIN LOGOUT
    // -------------------------------------------------

    window.adminLogout = function() {

        localStorage.removeItem("isAdminLoggedIn");

        showAdminLogin();

    };

}
