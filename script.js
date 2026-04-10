function caesar(str, shift) {
    return str.replace(/[a-z]/g, c =>
        String.fromCharCode((c.charCodeAt(0) - 97 + shift) % 26 + 97)
    );
}

function reverse(str) {
    return str.split("").reverse().join("");
}

function checksum(str) {
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        sum += str.charCodeAt(i) * (i + 1);
    }
    return sum % 1337;
}

function verify() {
    const input = document.getElementById("input").value;
    const result = document.getElementById("result");

    const hidden = document.getElementById("core").dataset.fragment;

    // STEP 1: decode hidden fragment
    const part = atob(hidden);

    // STEP 2: transform input
    let step1 = reverse(input.toLowerCase());
    let step2 = caesar(step1, 3);
    let step3 = btoa(step2);

    // STEP 3: expected reconstruction
    const expected = btoa("domainbreak");

    // STEP 4: checksum gate (extra difficulty)
    if (step3 === expected && checksum(input) % 7 === 3) {
        result.innerText = "Access Granted: CyberTrace{domain_break}";
    } else {
        result.innerText = "Infinity remains unbroken...";
    }
}