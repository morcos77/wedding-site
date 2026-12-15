/**
 * MORCOS & ELARIA - GOOGLE DRIVE GUEST UPLOAD BACKEND
 *
 * Deploy as a Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * The guest page is embedded in the GitHub Pages wedding website.
 * Messages are saved as text files in the message folder.
 * Photos/videos are uploaded into the video-and-images folder using
 * the Google Drive API resumable-upload protocol.
 */

const MESSAGE_FOLDER_ID = "1-GDcVER7fIgxH3Q96B7tRL7HdWhsDl9V";
const MEDIA_FOLDER_ID = "1OdoQioetSZr5RwTj89sVcjw2iLHGYU2k";

const MAX_FILE_BYTES = 300 * 1024 * 1024; // 300 MB
const CHUNK_BYTES = 1024 * 1024;          // 1 MB; multiple of 256 KB
const UPLOAD_CACHE_SECONDS = 21600;      // 6 hours

function doGet() {
  return HtmlService.createHtmlOutputFromFile("Upload")
    .setTitle("Morcos & Elaria - Guest Messages and Uploads")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Saves a guest message as a plain-text file in the user's Drive folder.
 */
function saveMessage(guestName, message, honeypot) {
  if (honeypot) {
    throw new Error("Submission rejected.");
  }

  guestName = String(guestName || "").trim().slice(0, 100);
  message = String(message || "").trim().slice(0, 5000);

  if (!guestName) throw new Error("Please enter your name.");
  if (!message) throw new Error("Please write a message.");

  const folder = DriveApp.getFolderById(MESSAGE_FOLDER_ID);
  const timestamp = Utilities.formatDate(
    new Date(),
    Session.getScriptTimeZone(),
    "yyyy-MM-dd_HH-mm-ss"
  );

  const safeName = guestName.replace(/[\\/:*?"<>|]/g, "_");
  const fileName = timestamp + " - " + safeName + ".txt";
  const content =
    "Name: " + guestName + "\n" +
    "Date: " + new Date().toISOString() + "\n\n" +
    message + "\n";

  folder.createFile(fileName, content, MimeType.PLAIN_TEXT);
  return { ok: true, message: "Thank you! Your message has been sent ❤️" };
}

/**
 * Starts a Google Drive resumable upload session.
 */
function beginUpload(fileName, mimeType, fileSize, honeypot) {
  if (honeypot) throw new Error("Upload rejected.");

  fileName = String(fileName || "guest-upload").slice(0, 180);
  mimeType = String(mimeType || "application/octet-stream");
  fileSize = Number(fileSize);

  if (!Number.isFinite(fileSize) || fileSize <= 0) {
    throw new Error("The selected file is empty or invalid.");
  }
  if (fileSize > MAX_FILE_BYTES) {
    throw new Error("Each file must be 300 MB or smaller.");
  }
  if (!(mimeType.startsWith("image/") || mimeType.startsWith("video/"))) {
    throw new Error("Only image and video files are accepted.");
  }

  const metadata = {
    name: fileName,
    mimeType: mimeType,
    parents: [MEDIA_FOLDER_ID]
  };

  const url = "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable";
  const response = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json; charset=UTF-8",
    payload: JSON.stringify(metadata),
    headers: {
      Authorization: "Bearer " + ScriptApp.getOAuthToken(),
      "X-Upload-Content-Type": mimeType,
      "X-Upload-Content-Length": String(fileSize)
    },
    followRedirects: false,
    muteHttpExceptions: true
  });

  const status = response.getResponseCode();
  if (status < 200 || status >= 300) {
    throw new Error("Google Drive could not start the upload (HTTP " + status + ").");
  }

  const headers = response.getAllHeaders();
  let sessionUrl = "";
  Object.keys(headers).forEach(function(key) {
    if (key.toLowerCase() === "location") sessionUrl = headers[key];
  });

  if (!sessionUrl) {
    throw new Error("Google Drive did not return an upload session URL.");
  }

  const uploadId = Utilities.getUuid();
  CacheService.getScriptCache().put(
    "upload_" + uploadId,
    JSON.stringify({ url: sessionUrl, mimeType: mimeType, size: fileSize }),
    UPLOAD_CACHE_SECONDS
  );

  return {
    uploadId: uploadId,
    chunkBytes: CHUNK_BYTES,
    fileSize: fileSize
  };
}

/**
 * Sends one chunk to the resumable Google Drive upload session.
 * startByte and endByte are zero-based and endByte is inclusive.
 */
function uploadChunk(uploadId, base64Chunk, startByte, endByte, totalBytes) {
  const cache = CacheService.getScriptCache();
  const saved = cache.get("upload_" + String(uploadId || ""));
  if (!saved) {
    throw new Error("The upload session expired. Please start the upload again.");
  }

  const session = JSON.parse(saved);
  startByte = Number(startByte);
  endByte = Number(endByte);
  totalBytes = Number(totalBytes);

  if (
    !Number.isInteger(startByte) ||
    !Number.isInteger(endByte) ||
    !Number.isInteger(totalBytes) ||
    startByte < 0 ||
    endByte < startByte ||
    endByte >= totalBytes ||
    totalBytes !== session.size
  ) {
    throw new Error("Invalid upload chunk information.");
  }

  const bytes = Utilities.base64Decode(String(base64Chunk || ""));
  const expectedLength = endByte - startByte + 1;
  if (bytes.length !== expectedLength || bytes.length > CHUNK_BYTES) {
    throw new Error("The upload chunk has an invalid size.");
  }

  const response = UrlFetchApp.fetch(session.url, {
    method: "put",
    contentType: session.mimeType,
    payload: bytes,
    headers: {
      Authorization: "Bearer " + ScriptApp.getOAuthToken(),
      "Content-Range": "bytes " + startByte + "-" + endByte + "/" + totalBytes
    },
    followRedirects: false,
    muteHttpExceptions: true
  });

  const status = response.getResponseCode();

  if (status === 308) {
    return { done: false };
  }

  if (status === 200 || status === 201) {
    cache.remove("upload_" + uploadId);
    let result = {};
    try {
      result = JSON.parse(response.getContentText() || "{}");
    } catch (e) {}
    return {
      done: true,
      fileName: result.name || "Uploaded file",
      fileId: result.id || ""
    };
  }

  throw new Error(
    "Google Drive upload failed (HTTP " + status + "). Please try this file again."
  );
}

