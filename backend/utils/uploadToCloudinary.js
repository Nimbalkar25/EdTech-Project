const cloudinary = require("cloudinary").v2;
const { Readable } = require("stream");

exports.uploadToCloudinary = (file, folder) => {
  return new Promise((resolve, reject) => {
    const isVideo = file.mimetype.startsWith("video/");

    const options = {
      folder,
      resource_type: isVideo ? "video" : "image",
      ...(isVideo && { chunk_size: 6 * 1024 * 1024 }), // 6 MB chunks
    };

    const uploadStream = cloudinary.uploader.upload_stream(
      options,
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    Readable.from(file.buffer).pipe(uploadStream);
  });
};

exports.deleteFromCloudinary = async (publicId, resourceType = "image") => {
  return await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};