import { useParams, useNavigate, Link } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
import { formatTien, tinhThamNien } from "../utils/helpers";
import avatarMacDinh from "../assets/avatar-default.png";

function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { timTheoId, xoaNhanVien } = useEmployees();

  const nv = timTheoId(id);

  // Nếu không tìm thấy nhân viên (VD: id sai hoặc đã bị xóa)
  if (!nv) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">Không tìm thấy nhân viên này.</p>
        <Link to="/" className="btn btn-primary btn-sm">Về danh sách</Link>
      </div>
    );
  }

  const xacNhanXoa = () => {
    if (window.confirm(`Bạn có chắc muốn xóa nhân viên "${nv.hoTen}" không?`)) {
      xoaNhanVien(nv.id);
      navigate("/");
    }
  };

  return (
    <div className="card employee-detail-card">
      <div className="card-body">
        <div className="row">
          <div className="col-md-3 text-center mb-3 mb-md-0">
            <img
              src={nv.anh || avatarMacDinh}
              alt={nv.hoTen}
              className="employee-detail-avatar mb-2"
            />
            <div>
              <span className={`badge ${nv.trangThai === "dang_lam" ? "bg-success" : "bg-secondary"}`}>
                {nv.trangThai === "dang_lam" ? "Đang làm" : "Nghỉ việc"}
              </span>
            </div>
          </div>

          <div className="col-md-9">
            <h3 className="mb-1">{nv.hoTen}</h3>
            <p className="text-muted mb-3">{nv.chucVu} · {nv.phongBan}</p>

            <div className="row detail-info-row">
              <div className="col-sm-6 mb-2">
                <span className="detail-label">Mã nhân viên</span>
                <p className="detail-value">{nv.maNV}</p>
              </div>
              <div className="col-sm-6 mb-2">
                <span className="detail-label">Ngày vào làm</span>
                <p className="detail-value">{nv.ngayVaoLam}</p>
              </div>
              <div className="col-sm-6 mb-2">
                <span className="detail-label">Thâm niên</span>
                <p className="detail-value">{tinhThamNien(nv.ngayVaoLam)} năm</p>
              </div>
              <div className="col-sm-6 mb-2">
                <span className="detail-label">Lương cơ bản</span>
                <p className="detail-value">{formatTien(nv.luong)}</p>
              </div>
              <div className="col-sm-6 mb-2">
                <span className="detail-label">Email</span>
                <p className="detail-value">{nv.email}</p>
              </div>
              <div className="col-sm-6 mb-2">
                <span className="detail-label">Số điện thoại</span>
                <p className="detail-value">{nv.sdt}</p>
              </div>
              <div className="col-12 mb-2">
                <span className="detail-label">Địa chỉ</span>
                <p className="detail-value">{nv.diaChi || "Chưa cập nhật"}</p>
              </div>
            </div>

            <div className="d-flex gap-2 mt-3">
              <Link to={`/edit/${nv.id}`} className="btn btn-warning btn-sm">
                Sửa thông tin
              </Link>
              <button className="btn btn-outline-danger btn-sm" onClick={xacNhanXoa}>
                Xóa nhân viên
              </button>
              <Link to="/" className="btn btn-outline-secondary btn-sm ms-auto">
                ← Về danh sách
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetail;