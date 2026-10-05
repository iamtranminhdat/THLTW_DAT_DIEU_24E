import Link from "next/link";
import { PageTitle } from "@/components/admin/ui";
import { Field } from "@/components/site/Cards";
import { categories, brands } from "@/lib/data";

const Select = ({ label, options, cols = "col-md-6" }) => (
  <div className={cols}><label className="form-label">{label}</label><select className="form-select">{options.map((o) => <option key={o}>{o}</option>)}</select></div>
);

export default function ProductFormPage() {
  return (
    <>
      <PageTitle title="Thêm / sửa món ăn" />
      <div className="card p-4">
        <div className="row g-3">
          <Field label="Tên món" placeholder="Cơm thịt kho trứng" cols="col-md-8" />
          <Field label="Đường dẫn (slug)" placeholder="com-thit-kho-trung" cols="col-md-4" />
          <Select label="Danh mục" options={categories.map((c) => c.name)} />
          <Select label="Bếp nấu" options={brands.map((b) => b.name)} />
          <Field label="Giá vốn" type="number" placeholder="28000" cols="col-md-4" />
          <Field label="Giá bán" type="number" placeholder="45000" cols="col-md-4" />
          <Field label="Số lượng" type="number" placeholder="100" cols="col-md-4" />
          <Field label="Mô tả ngắn" />
          <div className="col-12"><label className="form-label">Chi tiết món</label><textarea className="form-control" rows="4" /></div>
          <div className="col-md-6"><label className="form-label">Ảnh món</label><input type="file" className="form-control" /></div>
          <Select label="Trạng thái" options={["Hiển thị", "Ẩn"]} />
        </div>
        <div className="mt-4 d-flex gap-2">
          <button className="btn btn-brand">Lưu món</button>
          <Link href="/admin/san-pham" className="btn btn-outline-dark">Hủy</Link>
        </div>
      </div>
    </>
  );
}
