import React, { useState, useEffect } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import { fetchLoaiNhaDatList } from "../services/fetchData";

function TimKiem({ onSearch }) {
    const [filters, setFilters] = useState({
        TenNhaDat: "",
        TenLoaiDat: "",
        ThanhPho: "",
        Quan: "",
        Phuong: "",
        Duong: "",
        GiaMin: "",
        GiaMax: "",
        DienTichMin: "",
        DienTichMax: "",
        searchText: ""
    });

    const thanhPhoVN = [
        "Hà Nội",
        "Thành phố Hồ Chí Minh",
        "Đà Nẵng",
        "Hải Phòng",
        "Cần Thơ",
        "Thừa Thiên Huế",
        "An Giang",
        "Bắc Giang",
        "Bắc Ninh",
        "Thái Nguyên",
        "Đồng Nai",
        "Bình Định",
        "Đắk Lắk",
        "Đắk Nông",
        "Hà Giang",
        "Nam Định",
        "Hưng Yên",
        "Khánh Hòa",
        "Lâm Đồng",
        "Lai Châu",
        "Lào Cai",
        "Phú Thọ",
        "Quảng Ngãi",
        "Quảng Trị",
        "Thanh Hóa",
        "Nghệ An",
        "Hà Tĩnh",
        "Cao Bằng",
        "Điện Biên",
        "Lạng Sơn",
        "Sơn La",
        "Tây Ninh",
        "Vĩnh Long",
        "Đồng Tháp",
        "Kiên Giang",
        "Cà Mau"
    ];

    const [loaiDatList, setLoaiDatList] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const loaiDat = await fetchLoaiNhaDatList();
            setLoaiDatList(Array.isArray(loaiDat) ? loaiDat : loaiDat.data || []);
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
        }
    };


    const triggerSearch = (newFilters) => {
        setFilters(newFilters);
        onSearch(newFilters); // gọi API tìm kiếm luôn
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newFilters = { ...filters };

        if (name === "GiaBan" && value.includes("-")) {
            const [min, max] = value.split("-").map(Number);
            newFilters = { ...filters, GiaMin: min, GiaMax: max };
        } else if (name === "DienTich" && value.includes("-")) {
            const [min, max] = value.split("-").map(Number);
            newFilters = { ...filters, DienTichMin: min, DienTichMax: max };
        } else {
            newFilters = { ...filters, [name]: value };
        }

        triggerSearch(newFilters);
    };

    const handleSearchInputChange = (e) => {
        const { value } = e.target;
        const newFilters = { ...filters, searchText: value };
        triggerSearch(newFilters);
    };

    return (
        <div className="container mt-3">
            <div className="row">
                <div className="col-md-8 mx-auto">
                    <div className="input-group mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Tìm kiếm nhà đất"
                            name="searchText"
                            value={filters.searchText}
                            onChange={handleSearchInputChange}
                        />
                    </div>
                </div>

                <div className="col-md-8 mx-auto">
                    <div className="d-flex gap-2">
                        <select className="form-select" name="ThanhPho" onChange={handleChange}>
                            <option value="">-- Chọn Thành Phố --</option>
                            {thanhPhoVN.map((tp, idx) => (
                                <option key={idx} value={tp}>{tp}</option>
                            ))}
                        </select>

                        <select className="form-select" name="TenLoaiDat" onChange={handleChange}>
                            <option value="">-- Chọn Loại Đất --</option>
                            {loaiDatList.map((loai) => (
                                <option key={loai.id} value={loai.TenLoaiDat}>
                                    {loai.TenLoaiDat}
                                </option>
                            ))}
                        </select>

                        <select className="form-select" name="GiaBan" onChange={handleChange}>
                            <option value="">-- Chọn khoảng giá --</option>
                            <option value="0-1000000000">Dưới 1 tỷ</option>
                            <option value="1000000000-2000000000">1 tỷ - 2 tỷ</option>
                            <option value="2000000000-3000000000">2 tỷ - 3 tỷ</option>
                            <option value="3000000000-5000000000">3 tỷ - 5 tỷ</option>
                            <option value="5000000000-99999999999999">Trên 5 tỷ</option>
                        </select>

                        <select className="form-select" name="DienTich" onChange={handleChange}>
                            <option value="">-- Chọn diện tích --</option>
                            <option value="0-50">Dưới 50m²</option>
                            <option value="50-100">50 - 100m²</option>
                            <option value="100-200">100 - 200m²</option>
                            <option value="200-99999">Trên 200m²</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TimKiem;
