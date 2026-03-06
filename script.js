// 4. Create a class to represent the user's bank account
class BankAccount {
    constructor(initialBalance = 1000) {
        this.balance = initialBalance;
    }

    getBalance() {
        return this.balance;
    }

    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            return { success: true, message: `Successfully deposited ₹${amount.toFixed(2)}` };
        }
        return { success: false, message: 'Invalid deposit amount' };
    }

    withdraw(amount) {
        if (amount <= 0) {
            return { success: false, message: 'Invalid withdrawal amount' };
        }
        if (amount > this.balance) {
            return { success: false, message: 'Insufficient funds for withdrawal' };
        }
        this.balance -= amount;
        return { success: true, message: `Successfully withdrew ₹${amount.toFixed(2)}` };
    }
}

// 1. Create a class to represent the ATM machine
class ATM {
    // 5. Connect the ATM class with the user's bank account
    constructor(account) {
        this.account = account;
    }

    // 3. Implement methods for each option
    checkBalance() {
        return this.account.getBalance();
    }

    deposit(amount) {
        // 6. Validate user input (delegated to account or basic check here)
        return this.account.deposit(amount);
    }

    withdraw(amount) {
        // 6. Validate user input
        return this.account.withdraw(amount);
    }
}

// ---------------------------------------------------------
// UI logic
// ---------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the bank account and ATM instances
    const myAccount = new BankAccount(1250.50); // Starting with a sample balance
    const myATM = new ATM(myAccount);

    // DOM Elements
    const screenTime = document.getElementById('screen-time');
    const screenContent = document.getElementById('screen-content');
    const amountInput = document.getElementById('amount-input');
    const notificationArea = document.getElementById('notification-area');

    // Buttons
    const btnBalance = document.getElementById('btn-balance');
    const btnDeposit = document.getElementById('btn-deposit');
    const btnWithdraw = document.getElementById('btn-withdraw');
    const btnClear = document.getElementById('btn-clear');

    // Update time on screen
    function updateTime() {
        const now = new Date();
        screenTime.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    setInterval(updateTime, 1000);
    updateTime();

    // 7. Display appropriate messages to the user
    function showNotification(message, type = 'info') {
        notificationArea.textContent = message;
        notificationArea.className = `notification-area show ${type}`;

        // Hide after 3 seconds
        setTimeout(() => {
            notificationArea.className = 'notification-area';
        }, 3000);
    }

    function renderWelcomeScreen() {
        screenContent.innerHTML = `
            <div class="welcome-screen">
                <h2>Welcome back, USER!</h2>
                <p>Please select a transaction</p>
                <div class="quick-actions-hint">
                    <i class="ph ph-arrow-down-bold"></i>
                    <span>Use buttons below</span>
                    <i class="ph ph-arrow-down-bold"></i>
                </div>
            </div>
        `;
        amountInput.value = '';
        amountInput.focus();
    }

    function renderBalanceScreen(balance) {
        screenContent.innerHTML = `
             <div class="balance-view">
                <div class="label">Available Balance</div>
                <div class="amount">₹${balance.toFixed(2)}</div>
                <p style="font-size: 0.8rem; opacity: 0.7;">Thank you for banking with HDFC Bank.</p>
            </div>
        `;
    }

    function renderTransactionScreen(type, amount, balance) {
        screenContent.innerHTML = `
             <div class="transaction-view">
                <h3>Transaction Successful</h3>
                <div class="confirm-amount">${type === 'deposit' ? '+' : '-'}₹${amount.toFixed(2)}</div>
                <div class="label">New Balance: ₹${balance.toFixed(2)}</div>
            </div>
        `;
    }

    // Input Helper
    function getAmount() {
        const val = parseFloat(amountInput.value);
        if (isNaN(val)) return 0;
        return val;
    }

    // Button Event Listeners
    btnBalance.addEventListener('click', () => {
        const balance = myATM.checkBalance();
        renderBalanceScreen(balance);
        showNotification('Balance retrieved successfully', 'success');
        amountInput.value = '';
    });

    btnDeposit.addEventListener('click', () => {
        const amount = getAmount();
        if (amount <= 0) {
            showNotification('Please enter a valid amount to deposit', 'error');
            return;
        }

        const result = myATM.deposit(amount);
        if (result.success) {
            renderTransactionScreen('deposit', amount, myATM.checkBalance());
            showNotification(result.message, 'success');
            amountInput.value = '';
        } else {
            showNotification(result.message, 'error');
        }
    });

    btnWithdraw.addEventListener('click', () => {
        const amount = getAmount();
        if (amount <= 0) {
            showNotification('Please enter a valid amount to withdraw', 'error');
            return;
        }

        const result = myATM.withdraw(amount);
        if (result.success) {
            renderTransactionScreen('withdraw', amount, myATM.checkBalance());
            showNotification(result.message, 'success');
            amountInput.value = '';

            // Trigger cash slot animation
            const cashSlot = document.querySelector('.cash-slot');
            cashSlot.classList.add('active');
            setTimeout(() => cashSlot.classList.remove('active'), 2000);

        } else {
            showNotification(result.message, 'error');
            // Trigger cash slot error animation
            const cashSlot = document.querySelector('.cash-slot');
            cashSlot.classList.add('error');
            setTimeout(() => cashSlot.classList.remove('error'), 1000);
        }
    });

    btnClear.addEventListener('click', () => {
        renderWelcomeScreen();
    });

    // Initialize with welcome screen
    renderWelcomeScreen();
});
