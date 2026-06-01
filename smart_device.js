/**
 * HỆ THỐNG QUẢN LÝ THIẾT BỊ IOT - SMARTLIFE (LEGACY CODE)
 * Vấn đề: Khởi tạo thủ công, thiếu nhất quán, quên biến trạng thái.
 */

class SmartDevice {
    constructor(deviceName, type) {
        this.deviceId = Math.random().toString(36).slice(2, 10);
        this.deviceName = deviceName;
        this.type = type;
        this.isOn = false;
        this.battery = 100;
    }
    checkStatus() {
        console.log(`thiết bị ${this.deviceName} đang ở trạng thái: ${this.isOn ? "Bật" : "Tắt"}`);
    }
}
const devices = [];
for (let i = 1; i <= 100; i++) {
    devices.push(
        new SmartDevice(
            `Thiết bị ${i}`,
            "Generic"
        )
    );
}
let invalidInstances = [];
let invalidDevices = [];
for (const device of devices) {
    if (
        device.isOn !== false ||
        device.battery !== 100 ||
        !device.deviceId
    ) {
        invalidDevices.push(device);
    }

    if (!(device instanceof SmartDevice)) {
        invalidInstances.push(device);
    }
}
if (invalidInstances.length === 0) {
    console.log("✅ PASS: Tất cả object đều là SmartDevice.");
}
const livingRoomLamp = new SmartDevice ("Đèn phòng khách", "Light");
const bedroomAC = new SmartDevice ("Điều hòa phòng ngủ", "AirConditioner");
const kitchenWB = new SmartDevice ("Bồn rửa mặt phòng tắm", "Lavabo");
console.log("\n===== KIỂM TRA 3 THIẾT BỊ THỰC =====");
console.log(livingRoomLamp);//deviceId: 'cfnbih91',
                            //deviceName: 'Đèn phòng khách',
                            //type: 'Light',
                            //isOn: false,
                            //battery: 100
                            
console.log(bedroomAC);//deviceId: 'm8cdru1s',
                        //deviceName: 'Điều hòa phòng ngủ',
                        //type: 'AirConditioner',
                        //isOn: false,
                        //battery: 100

console.log(kitchenWB);//deviceId: 'u22wbmwt',
                       //deviceName: 'Bồn rửa mặt phòng tắm',
                       //type: 'Lavabo',
                       //isOn: false,
                       //battery: 100