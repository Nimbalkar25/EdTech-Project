const sharp = require("sharp");

exports.validateVideoAndThumbnail = async (req, res, next) => {
  try {
    // No file uploaded? Just continue.
    if (!req.file) {
      return next();
    }

    const fileSizeMB = req.file.size / (1024 * 1024);
    const isImage = req.file.mimetype.startsWith("image/");
    const isVideo = req.file.mimetype.startsWith("video/");

    // Reject unsupported file types
    if (!isImage && !isVideo) {
      return res.status(400).json({
        success: false,
        message: "Only image thumbnails and video files are allowed.",
      });
    }

    // --- THUMBNAIL VALIDATION (Images only) ---
    if (isImage) {
      if (fileSizeMB > 6) {
        return res.status(400).json({
          success: false,
          message: "Thumbnail size must be max 6MB.",
        });
      }

      const metadata = await sharp(req.file.buffer).metadata();
      const ratio = metadata.width / metadata.height;

      if (Math.abs(ratio - 16 / 9) > 0.01) {
        return res.status(400).json({
          success: false,
          message: "Thumbnail must have a 16:9 aspect ratio.",
        });
      }

      if (metadata.width < 1024 || metadata.height < 576) {
        return res.status(400).json({
          success: false,
          message: "Minimum thumbnail resolution is 1024x576.",
        });
      }

      return next();
    }

    // --- VIDEO VALIDATION (Videos skip sharp) ---
    if (isVideo) {
      const MAX_VIDEO_MB = 100; // Matches Cloudinary free tier limit; raise on paid plans/S3

      if (fileSizeMB > MAX_VIDEO_MB) {
        return res.status(400).json({
          success: false,
          message: `Video size must be max ${MAX_VIDEO_MB}MB.`,
        });
      }

      return next();
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};