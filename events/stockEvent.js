import EventEmitter from "events";

const stockEmitter = new EventEmitter();

// Listener
stockEmitter.on("lowStock", (medicine) => {
    console.log("🚨 LOW STOCK ALERT");
    console.log(`Medicine: ${medicine.name}`);
    console.log(`Current Stock: ${medicine.stock}`);
});

export default stockEmitter;