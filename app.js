console.log("Block Explorer started");
console.log("Ethers version:", ethers.version);


// GLOBAL VARIABLES

let provider;
let signer;
let account;


// CONNECT WALLET

const connectBtn = document.querySelector('#connectBtn');
const accountText = document.querySelector('#account');

connectBtn.addEventListener('click', async () => {
  if (!window.ethereum) {
    alert("Install MetaMask");
    return;
  }

  provider = new ethers.providers.Web3Provider(window.ethereum);
  await provider.send("eth_requestAccounts", []);

  signer = provider.getSigner();
  account = await signer.getAddress();

  accountText.textContent = `Connected: ${account.slice(0,6)}...${account.slice(-4)}`;
});



// GET BALANCE

const balanceBtn = document.querySelector('#balanceBtn');
const addressInput = document.querySelector('#addressInput');
const balanceResult = document.querySelector('#balanceResult');

balanceBtn.addEventListener('click', async () => {

  if (!provider) {
    balanceResult.textContent = "Please connect wallet first";
    return;
  }

  const address = addressInput.value;

  if (!ethers.utils.isAddress(address)) {
    balanceResult.textContent = "Invalid address";
    return;
  }

  balanceResult.textContent = "Loading...";

  try {
    const balance = await provider.getBalance(address);
    const eth = ethers.utils.formatEther(balance);

    balanceResult.textContent = `Balance: ${parseFloat(eth).toFixed(4)} ETH`;

  } catch (error) {
    console.error(error);
    balanceResult.textContent = "Error getting balance";
  }
});


// SEND ETH

const sendBtn = document.querySelector('#sendBtn');
const toInput = document.querySelector('#toInput');
const amountInput = document.querySelector('#amountInput');
const status = document.querySelector('#status');

sendBtn.addEventListener('click', async () => {

  if (!provider || !signer) {
    status.textContent = "Please connect wallet first";
    return;
  }

  const to = toInput.value;
  const amount = amountInput.value;

  if (!ethers.utils.isAddress(to)) {
    status.textContent = "Invalid address";
    return;
  }

  if (!amount || isNaN(amount)) {
    status.textContent = "Invalid amount";
    return;
  }

  try {
    status.textContent = "Sending transaction...";

    const tx = await signer.sendTransaction({
      to: to,
      value: ethers.utils.parseEther(amount)
    });

    console.log(tx);

    status.textContent = "Transaction sent! Waiting for confirmation...";

    await tx.wait();

    status.textContent = "Transaction confirmed ✅";

  } catch (error) {
    console.error(error);
    status.textContent = "Transaction failed ❌";
  }
});



// GET BLOCK NUMBER

const blockBtn = document.querySelector('#blockBtn');
const blockResult = document.querySelector('#blockResult');

blockBtn.addEventListener('click', async () => {

  if (!provider) {
    blockResult.textContent = "Please connect wallet first";
    return;
  }

  try {
    blockResult.textContent = "Loading...";

    const blockNumber = await provider.getBlockNumber();

    blockResult.textContent = `Latest Block: ${blockNumber}`;

  } catch (error) {
    console.error(error);
    blockResult.textContent = "Error getting block number";
  }
});