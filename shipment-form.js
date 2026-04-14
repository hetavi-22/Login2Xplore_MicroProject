var connectionToken = "90937802|-31949236289987664|90958090";
var dbName = "DELIVERY-DB";
var relName = "SHIPMENT-TABLE-v1";


function runJpdbCommand(requestString, apiPath) {
  jQuery.ajaxSetup({ async: false });
  var response = executeCommand(requestString, apiPath);
  jQuery.ajaxSetup({ async: true });
  return response;
}

function saveRecNo2LS(jsonObj) {
  var rec = JSON.parse(jsonObj.data);
  localStorage.setItem("recNo", rec.rec_no);
}

function fillData(jsonObj) {
  saveRecNo2LS(jsonObj);
  var rec = JSON.parse(jsonObj.data).record;
  $("#Shipment_No").val(rec.Shipment_No);
  $("#Description").val(rec.Description);
  $("#Source").val(rec.Source);
  $("#Destination").val(rec.Destination);
  $("#Shipping_Date").val(rec.Shipping_Date);
  $("#Expected_Delivery_Date").val(rec.Expected_Delivery_Date);
}

function getShipmentNoJsonObj() {
  var shipmentNo = $("#Shipment_No").val();
  var jsonStr = {
    Shipment_No: shipmentNo
  };
  return JSON.stringify(jsonStr);
}
function resetForm() {
  $("#Shipment_No").val("");
  $("#Description").val("");
  $("#Source").val("");
  $("#Destination").val("");
  $("#Shipping_Date").val("");
  $("#Expected_Delivery_Date").val("");
  $("#Shipment_No").prop("disabled", false);
  $("#btnSave").prop("disabled", true);
  $("#btnUpdate").prop("disabled", true);
  $("#btnReset").prop("disabled", true);

  $("#Shipment_No").focus();
}

function validateData() {
  var shipmentNo, description, source, destination, shippingDate, expectedDelivery;
  shipmentNo = $("#Shipment_No").val();
  description = $("#Description").val();
  source = $("#Source").val();
  destination = $("#Destination").val();
  shippingDate = $("#Shipping_Date").val();
  expectedDelivery = $("#Expected_Delivery_Date").val();

  if (!shipmentNo) {
    alert("Shipment No. is required");
    $("#Shipment_No").focus();
    return null;
  }
  if (!description) {
    alert("Description is required");
    $("#Description").focus();
    return null;
  }
  if (!source) {
    alert("Source is required");
    $("#Source").focus();
    return null;
  }
  if (!destination) {
    alert("Destination is required");
    $("#Destination").focus();
    return null;
  }
  if (!shippingDate) {
    alert("Shipping Date is required");
    $("#Shipping_Date").focus();
    return null;
  }
  if (!expectedDelivery) {
    alert("Expected Delivery Date is required");
    $("#Expected_Delivery_Date").focus();
    return null;
  }

  var jsonStrObj = {
    Shipment_No: shipmentNo,
    Description: description,
    Source: source,
    Destination: destination,
    Shipping_Date: shippingDate,
    Expected_Delivery_Date: expectedDelivery
  };
  return JSON.stringify(jsonStrObj);
}

function getShipment() {
  var shipmentnoJsonObj = getShipmentNoJsonObj();
  var getRequest = createGET_BY_KEYRequest(
    connectionToken,
    dbName,
    relName,
    shipmentnoJsonObj
  );
  var res = runJpdbCommand(getRequest, irlPartUrl);
  if (res.status === 400) {
    $("#btnSave").prop("disabled", false);
    $("#btnReset").prop("disabled", false);
    $("#Description").focus();
  } else if (res.status === 200) {
    $("#Shipment_No").prop("disabled", true);
    fillData(res);
    // alert(res.data);
    $("#btnUpdate").prop("disabled", false);
    $("#btnReset").prop("disabled", false);
    $("#Description").focus();
  }
}

function saveShipment() {
  var jsonStrObj = validateData();
  if (jsonStrObj == null) return;
  var putRequest = createPUTRequest(
    connectionToken,
    jsonStrObj,
    dbName,
    relName
  );
  var res = runJpdbCommand(putRequest, imlPartUrl);
  resetForm();
}

function changeShipment() {
  $("#btnUpdate").prop("disabled", true);
  jsonUpdateObj = validateData();
  var updateRequest = createUPDATERecordRequest(
    connectionToken,
    jsonUpdateObj,
    dbName,
    relName,
    localStorage.getItem("recNo")
  );
  var res = runJpdbCommand(updateRequest, imlPartUrl);
  console.log(res);
  resetForm();
}
