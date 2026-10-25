const mongoose = require("mongoose");
const Inquiry = require("../models/inquiry");
const { transporter } = require("../config/email");

// ======================================================
// CREATE INQUIRY / RFQ
// PUBLIC
// ======================================================

const createInquiry = async (req, res) => {
  try {
    const {
      companyName,
      contactPerson,
      email,
      phone,
      country,
      city,
      productName,
      category,
      quantity,
      unit,
      dosageForm,
      packaging,
      requirement,
      source,
      expectedDelivery,
    } = req.body;

    // ==================================================
    // REQUIRED FIELDS
    // ==================================================

    if (
      !companyName ||
      !contactPerson ||
      !email ||
      !country ||
      !productName ||
      !quantity ||
      !requirement
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Company name, contact person, email, country, product name, quantity and requirement are required",
      });
    }

    // ==================================================
    // CLEAN BUYER EMAIL
    // ==================================================

    const buyerEmail = email.toLowerCase().trim();

    // ==================================================
    // GENERATE INQUIRY NUMBER
    // ==================================================

    const lastInquiry = await Inquiry.findOne().sort({
      createdAt: -1,
    });

    let nextNumber = 1;

    if (lastInquiry?.inquiryNumber) {
      const numberPart =
        lastInquiry.inquiryNumber.split("-").pop();

      const parsedNumber = parseInt(numberPart, 10);

      if (!isNaN(parsedNumber)) {
        nextNumber = parsedNumber + 1;
      }
    }

    const inquiryNumber = `JLS-RFQ-${String(
      nextNumber
    ).padStart(4, "0")}`;

    // ==================================================
    // CREATE INQUIRY IN DATABASE
    // ==================================================

    const inquiry = await Inquiry.create({
      inquiryNumber,

      companyName,
      contactPerson,

      email: buyerEmail,

      phone,
      country,
      city,

      productName,
      category,
      quantity,
      unit,
      dosageForm,
      packaging,

      requirement,

      source: source || "website",

      status: "new",

      expectedDelivery:
        expectedDelivery || null,
    });

    console.log("==============================================");
    console.log("NEW INQUIRY CREATED");
    console.log("Inquiry Number :", inquiryNumber);
    console.log("Buyer Name     :", contactPerson);
    console.log("Buyer Email    :", buyerEmail);
    console.log("Product        :", productName);
    console.log("==============================================");

    // ==================================================
    // EMAIL 1
    // NOTIFY JIVANTA-LIFESCIENCES / ADMIN
    // ==================================================

    try {
      const adminMailResult = await transporter.sendMail({
        from: `"Jivanta-Lifesciences" <${process.env.MAIL_USER}>`,

        to: process.env.ADMIN_EMAIL,

        subject: `New Inquiry Received - ${inquiryNumber}`,

        replyTo: buyerEmail,

        html: `
          <div style="
            font-family: Arial, sans-serif;
            background-color: #f4f7fa;
            padding: 30px;
          ">

            <div style="
              max-width: 700px;
              margin: auto;
              background: #ffffff;
              border-radius: 10px;
              padding: 30px;
              border: 1px solid #e2e8f0;
            ">

              <h2 style="
                color: #174a78;
                margin-bottom: 5px;
              ">
                Jivanta-Lifesciences
              </h2>

              <p style="
                color: #64748b;
                margin-top: 0;
              ">
                Pharmaceutical Exports
              </p>

              <hr style="
                border: 0;
                border-top: 1px solid #e2e8f0;
              ">

              <h3 style="color: #174a78;">
                New Inquiry / RFQ Received
              </h3>

              <p>
                A new buyer inquiry has been submitted through the
                Jivanta-Lifesciences website.
              </p>

              <table style="
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
              ">

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Inquiry Number
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.inquiryNumber}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Company
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.companyName}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Contact Person
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.contactPerson}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Buyer Email
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.email}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Phone
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.phone || "Not provided"}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Country
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.country}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    City
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.city || "Not provided"}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Product
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.productName}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Category
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.category || "Not specified"}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Quantity
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.quantity}
                    ${inquiry.unit ? ` ${inquiry.unit}` : ""}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Dosage Form
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.dosageForm || "Not specified"}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Packaging
                  </td>
                  <td style="padding: 10px;">
                    ${inquiry.packaging || "Not specified"}
                  </td>
                </tr>

                <tr>
                  <td style="padding: 10px; font-weight: bold;">
                    Expected Delivery
                  </td>
                  <td style="padding: 10px;">
                    ${
                      inquiry.expectedDelivery ||
                      "Not specified"
                    }
                  </td>
                </tr>

              </table>

              <div style="
                margin-top: 20px;
                padding: 15px;
                background: #f8fafc;
                border-left: 4px solid #168acb;
              ">

                <strong>Buyer Requirement:</strong>

                <p>
                  ${inquiry.requirement}
                </p>

              </div>

              <p style="
                margin-top: 30px;
                color: #64748b;
                font-size: 13px;
              ">
                Please review this inquiry from the admin dashboard
                and respond to the buyer accordingly.
              </p>

              <hr style="
                border: 0;
                border-top: 1px solid #e2e8f0;
              ">

              <p style="
                color: #64748b;
                font-size: 12px;
              ">
                This is an automated notification from
                Jivanta-Lifesciences.
              </p>

            </div>
          </div>
        `,
      });

      console.log("==============================================");
      console.log("ADMIN EMAIL DEBUG");
      console.log("To       :", process.env.ADMIN_EMAIL);
      console.log("Accepted :", adminMailResult.accepted);
      console.log("Rejected :", adminMailResult.rejected);
      console.log("Message ID:", adminMailResult.messageId);
      console.log("Response :", adminMailResult.response);
      console.log("==============================================");

      console.log(
        `Inquiry notification email sent: ${inquiryNumber}`
      );

    } catch (emailError) {
      console.error(
        "INQUIRY ADMIN EMAIL ERROR:",
        emailError.message
      );
    }

    // ==================================================
    // EMAIL 2
    // AUTOMATIC ACKNOWLEDGEMENT TO BUYER
    // ==================================================

    try {
      const buyerMailResult = await transporter.sendMail({
        from: `"Jivanta-Lifesciences" <${process.env.MAIL_USER}>`,

        to: buyerEmail,

        replyTo: process.env.MAIL_USER,

        subject:
          `Inquiry Received - ${inquiryNumber} | Jivanta-Lifesciences`,

        html: `
          <div style="
            font-family: Arial, sans-serif;
            background-color: #f4f7fa;
            padding: 30px;
          ">

            <div style="
              max-width: 700px;
              margin: auto;
              background: #ffffff;
              border-radius: 10px;
              padding: 30px;
              border: 1px solid #e2e8f0;
            ">

              <h2 style="
                color: #174a78;
                margin-bottom: 5px;
              ">
                Jivanta-Lifesciences
              </h2>

              <p style="
                color: #64748b;
                margin-top: 0;
              ">
                Pharmaceutical Exports
              </p>

              <hr style="
                border: 0;
                border-top: 1px solid #e2e8f0;
              ">

              <p>
                Dear ${inquiry.contactPerson},
              </p>

              <p>
                Thank you for contacting
                <strong>Jivanta-Lifesciences</strong>.
              </p>

              <p>
                We have successfully received your inquiry.
                Our team will review your requirements and get
                back to you with the appropriate details.
              </p>

              <div style="
                background: #f8fafc;
                padding: 18px;
                border-radius: 8px;
                margin: 25px 0;
              ">

                <p>
                  <strong>Inquiry Number:</strong>
                  ${inquiry.inquiryNumber}
                </p>

                <p>
                  <strong>Product:</strong>
                  ${inquiry.productName}
                </p>

                <p>
                  <strong>Quantity:</strong>
                  ${inquiry.quantity}
                  ${inquiry.unit ? ` ${inquiry.unit}` : ""}
                </p>

                <p>
                  <strong>Country:</strong>
                  ${inquiry.country}
                </p>

              </div>

              <p>
                Please keep the above inquiry number for future
                correspondence regarding this requirement.
              </p>

              <p>
                Our team will contact you shortly.
              </p>

              <br>

              <p>
                Best regards,<br>
                <strong>Jivanta-Lifesciences</strong><br>
                Pharmaceutical Exports
              </p>

              <hr style="
                border: 0;
                border-top: 1px solid #e2e8f0;
              ">

              <p style="
                color: #64748b;
                font-size: 12px;
              ">
                This is an automated acknowledgement of your inquiry.
              </p>

            </div>
          </div>
        `,
      });

      // ==================================================
      // BUYER EMAIL DEBUG
      // ==================================================

      console.log("==============================================");
      console.log("BUYER EMAIL DEBUG");
      console.log("Inquiry Number :", inquiryNumber);
      console.log("Buyer Email    :", buyerEmail);
      console.log("From           :", process.env.MAIL_USER);
      console.log("Accepted       :", buyerMailResult.accepted);
      console.log("Rejected       :", buyerMailResult.rejected);
      console.log("Message ID     :", buyerMailResult.messageId);
      console.log("Response       :", buyerMailResult.response);
      console.log("==============================================");

      console.log(
        `Buyer acknowledgement email sent: ${inquiryNumber}`
      );

    } catch (emailError) {

      console.error("==============================================");
      console.error("BUYER ACKNOWLEDGEMENT EMAIL ERROR");
      console.error("Buyer Email:", buyerEmail);
      console.error("Error:", emailError);
      console.error("==============================================");
    }

    // ==================================================
    // FINAL RESPONSE
    // ==================================================

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      inquiry,
    });

  } catch (error) {

    console.error(
      "CREATE INQUIRY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL INQUIRIES
// ADMIN ONLY
// ======================================================

const getAllInquiries = async (req, res) => {
  try {

    const inquiries = await Inquiry.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries,
    });

  } catch (error) {

    console.error(
      "GET ALL INQUIRIES ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET SINGLE INQUIRY
// ADMIN ONLY
// ======================================================

const getInquiryById = async (req, res) => {
  try {

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry ID",
      });
    }

    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      inquiry,
    });

  } catch (error) {

    console.error(
      "GET INQUIRY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// UPDATE INQUIRY
// ADMIN ONLY
// ======================================================

const updateInquiry = async (req, res) => {
  try {

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry ID",
      });
    }

    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    const {
      companyName,
      contactPerson,
      email,
      phone,
      country,
      city,
      productName,
      category,
      quantity,
      unit,
      dosageForm,
      packaging,
      requirement,
      source,
      status,
      expectedDelivery,
    } = req.body;


    // ==================================================
    // BUYER INFORMATION
    // ==================================================

    if (companyName !== undefined) {
      inquiry.companyName = companyName;
    }

    if (contactPerson !== undefined) {
      inquiry.contactPerson = contactPerson;
    }

    if (email !== undefined) {
      inquiry.email = email.toLowerCase().trim();
    }

    if (phone !== undefined) {
      inquiry.phone = phone;
    }

    if (country !== undefined) {
      inquiry.country = country;
    }

    if (city !== undefined) {
      inquiry.city = city;
    }


    // ==================================================
    // PRODUCT REQUIREMENT
    // ==================================================

    if (productName !== undefined) {
      inquiry.productName = productName;
    }

    if (category !== undefined) {
      inquiry.category = category;
    }

    if (quantity !== undefined) {
      inquiry.quantity = quantity;
    }

    if (unit !== undefined) {
      inquiry.unit = unit;
    }

    if (dosageForm !== undefined) {
      inquiry.dosageForm = dosageForm;
    }

    if (packaging !== undefined) {
      inquiry.packaging = packaging;
    }

    if (requirement !== undefined) {
      inquiry.requirement = requirement;
    }


    // ==================================================
    // BUSINESS INFORMATION
    // ==================================================

    if (source !== undefined) {
      inquiry.source = source;
    }

    if (status !== undefined) {
      inquiry.status = status;
    }

    if (expectedDelivery !== undefined) {
      inquiry.expectedDelivery =
        expectedDelivery || null;
    }


    // ==================================================
    // SAVE
    // ==================================================

    await inquiry.save();

    return res.status(200).json({
      success: true,
      message: "Inquiry updated successfully",
      inquiry,
    });

  } catch (error) {

    console.error(
      "UPDATE INQUIRY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE INQUIRY
// ADMIN ONLY
// ======================================================

const deleteInquiry = async (req, res) => {
  try {

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry ID",
      });
    }

    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    await Inquiry.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully",
    });

  } catch (error) {

    console.error(
      "DELETE INQUIRY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// EXPORT
// ======================================================

module.exports = {
  createInquiry,
  getAllInquiries,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
};