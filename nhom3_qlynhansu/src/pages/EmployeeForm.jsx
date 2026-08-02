import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
import { DANH_SACH_PHONG_BAN, DANH_SACH_CHUC_VU } from "../utils/helpers";

const FORM_RONG = {
  hoTen: "",
  phongBan: DANH_SACH_PHONG_BAN[0],
  chucVu: DANH_SACH_CHUC_VU[0],
  ngayVaoLam: "",
  luong: "",
  email: "",
  sdt: "",
  diaChi: "",
  anh: "",
  trangThai: "dang_lam",
};

function EmployeeForm() {
  const { id } = useParams(); // có id -> đang Sửa, không có -> đang Thêm
  const navigate = useNavigate();
  const { themNhanVien, suaNhanVien, timTheoId } = useEmployees();

  const dangSua = Boolean(id);

  const [form, setForm] = useState(FORM_RONG);
  const [loi, setLoi] = useState({});

  // Nếu đang ở chế độ Sửa, đổ dữ liệu nhân viên hiện có vào form
  useEffect(() => {
    if (dangSua) {
      const nv = timTheoId(id);
      if (nv) setForm(nv);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Xóa lỗi của trường đó ngay khi người dùng bắt đầu sửa lại
    if (loi[name]) setLoi({ ...loi, [name]: "" });
  };

  // Xử lý chọn ảnh: đọc file, convert sang base64 để lưu được vào LocalStorage
  const handleChonAnh = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setLoi({ ...loi, anh: "File phải là hình ảnh (jpg, png...)" });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm({ ...form, anh: reader.result });
      setLoi({ ...loi, anh: "" });
    };
    reader.readAsDataURL(file);
  };

  // Validate toàn bộ form, trả về object chứa lỗi (rỗng nếu hợp lệ)
  const validate = () => {
    const loiMoi = {};

    if (!form.hoTen.trim()) loiMoi.hoTen = "Vui lòng nhập họ tên";
    if (!form.phongBan) loiMoi.phongBan = "Vui lòng chọn phòng ban";
    if (!form.chucVu) loiMoi.chucVu = "Vui lòng chọn chức vụ";

    if (!form.ngayVaoLam) {
      loiMoi.ngayVaoLam = "Vui lòng chọn ngày vào làm";
    } else if (new Date(form.ngayVaoLam) > new Date()) {
      loiMoi.ngayVaoLam = "Ngày vào làm không được ở tương lai";
    }

    if (!form.luong) {
      loiMoi.luong = "Vui lòng nhập lương";
    } else if (Number(form.luong) <= 0) {
      loiMoi.luong = "Lương phải lớn hơn 0";
    }

    if (!form.email.trim()) {
      loiMoi.email = "Vui lòng nhập email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      loiMoi.email = "Email không đúng định dạng";
    }

    if (!form.sdt.trim()) {
      loiMoi.sdt = "Vui lòng nhập số điện thoại";
    } else if (!/^0\d{9}$/.test(form.sdt)) {
      loiMoi.sdt = "SĐT phải gồm 10 số, bắt đầu bằng 0";
    }

    return loiMoi;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const loiMoi = validate();

    if (Object.keys(loiMoi).length > 0) {
      setLoi(loiMoi);
      return;
    }

    const duLieuLuu = { ...form, luong: Number(form.luong) };

    if (dangSua) {
      suaNhanVien(Number(id), duLieuLuu);
    } else {
      themNhanVien(duLieuLuu);
    }

    navigate("/");
  };

  return (
    <div className="card">
      <div className="card-body">
        <h2 className="h5 mb-3">{dangSua ? "Sửa thông tin nhân viên" : "Thêm nhân viên mới"}</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            {/* Họ tên */}
            <div className="col-md-6">
              <label className="form-label">
                Họ tên <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="hoTen"
                className={`form-control ${loi.hoTen ? "is-invalid" : ""}`}
                value={form.hoTen}
                onChange={handleChange}
                placeholder="VD: Nguyễn Văn A"
              />
              {loi.hoTen && <div className="invalid-feedback">{loi.hoTen}</div>}
            </div>

            {/* Phòng ban */}
            <div className="col-md-6">
              <label className="form-label">
                Phòng ban <span className="text-danger">*</span>
              </label>
              <select
                name="phongBan"
                className={`form-select ${loi.phongBan ? "is-invalid" : ""}`}
                value={form.phongBan}
                onChange={handleChange}
              >
                {DANH_SACH_PHONG_BAN.map((pb) => (
                  <option key={pb} value={pb}>{pb}</option>
                ))}
              </select>
              {loi.phongBan && <div className="invalid-feedback">{loi.phongBan}</div>}
            </div>

            {/* Chức vụ */}
            <div className="col-md-6">
              <label className="form-label">
                Chức vụ <span className="text-danger">*</span>
              </label>
              <select
                name="chucVu"
                className={`form-select ${loi.chucVu ? "is-invalid" : ""}`}
                value={form.chucVu}
                onChange={handleChange}
              >
                {DANH_SACH_CHUC_VU.map((cv) => (
                  <option key={cv} value={cv}>{cv}</option>
                ))}
              </select>
              {loi.chucVu && <div className="invalid-feedback">{loi.chucVu}</div>}
            </div>

            {/* Ngày vào làm */}
            <div className="col-md-6">
              <label className="form-label">
                Ngày vào làm <span className="text-danger">*</span>
              </label>
              <input
                type="date"
                name="ngayVaoLam"
                className={`form-control ${loi.ngayVaoLam ? "is-invalid" : ""}`}
                value={form.ngayVaoLam}
                onChange={handleChange}
              />
              {loi.ngayVaoLam && <div className="invalid-feedback">{loi.ngayVaoLam}</div>}
            </div>

            {/* Lương */}
            <div className="col-md-6">
              <label className="form-label">
                Lương cơ bản (VNĐ) <span className="text-danger">*</span>
              </label>
              <input
                type="number"
                name="luong"
                className={`form-control ${loi.luong ? "is-invalid" : ""}`}
                value={form.luong}
                onChange={handleChange}
                placeholder="VD: 15000000"
              />
              {loi.luong && <div className="invalid-feedback">{loi.luong}</div>}
            </div>

            {/* Trạng thái */}
            <div className="col-md-6">
              <label className="form-label">
                Trạng thái <span className="text-danger">*</span>
              </label>
              <select
                name="trangThai"
                className="form-select"
                value={form.trangThai}
                onChange={handleChange}
              >
                <option value="dang_lam">Đang làm</option>
                <option value="nghi_viec">Nghỉ việc</option>
              </select>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label">
                Email <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="email"
                className={`form-control ${loi.email ? "is-invalid" : ""}`}
                value={form.email}
                onChange={handleChange}
                placeholder="VD: email@company.com"
              />
              {loi.email && <div className="invalid-feedback">{loi.email}</div>}
            </div>

            {/* SĐT */}
            <div className="col-md-6">
              <label className="form-label">
                Số điện thoại <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="sdt"
                className={`form-control ${loi.sdt ? "is-invalid" : ""}`}
                value={form.sdt}
                onChange={handleChange}
                placeholder="VD: 0901234567"
              />
              {loi.sdt && <div className="invalid-feedback">{loi.sdt}</div>}
            </div>

            {/* Địa chỉ */}
            <div className="col-md-6">
              <label className="form-label">Địa chỉ</label>
              <input
                type="text"
                name="diaChi"
                className="form-control"
                value={form.diaChi}
                onChange={handleChange}
                placeholder="Không bắt buộc"
              />
            </div>

            {/* Ảnh */}
            <div className="col-md-6">
              <label className="form-label">Ảnh chân dung</label>
              <input
                type="file"
                accept="image/*"
                className={`form-control ${loi.anh ? "is-invalid" : ""}`}
                onChange={handleChonAnh}
              />
              {loi.anh && <div className="invalid-feedback">{loi.anh}</div>}
              {form.anh && (
                <img src={form.anh} alt="Xem trước" className="mt-2 employee-thumbnail" />
              )}
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary">
              {dangSua ? "Lưu thay đổi" : "Thêm nhân viên"}
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/")}>
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;