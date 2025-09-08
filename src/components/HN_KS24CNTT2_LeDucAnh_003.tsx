import { useState, useEffect } from "react";
import { Table, Input, Button, Tag } from "antd";
import { v6 as uuid } from "uuid";

interface Product {
  id: string;
  name: string;
  price: number;
  status: "active" | "inactive";
}

export default function HN_KS24CNTT2_LeDucAnh_003() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [status, setStatus] = useState<"active" | "inactive">("active");

  useEffect(() => {
    const saved = localStorage.getItem("products");

    if (saved) {
      setProducts(JSON.parse(saved) as Product[]);
    }
  }, []);

  const saveData = (data: Product[]) => {
    localStorage.setItem("products", JSON.stringify(data));
  };

  const handleAdd = () => {
    if (!name || !price) {
      alert("Vui lòng nhập đầy đủ tên sản phẩm và giá tiền ");
      return;
    }

    const newProduct: Product = {
      id: uuid(),
      name,
      price: Number(price),
      status,
    };

    const newData = [...products, newProduct];

    setProducts(newData);
    saveData(newData);

    setName("");
    setPrice("");
    setStatus("active");
  };

  const handleDelete = (id: string) => {
    const filtered = products.filter((p) => p.id !== id);

    setProducts(filtered);
    saveData(filtered);
  };

  const handleToggleStatus = (id: string) => {
    const updated = products.map((p) =>
      p.id === id
        ? {
            ...p,
            status:
              p.status === "active"
                ? "inactive"
                : ("active" as "active" | "inactive"),
          }
        : p
    );

    setProducts(updated);

    saveData(updated);
  };

  const columns = [
    { title: "Tên sản phẩm", dataIndex: "name", key: "name" },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",

      render: (price: number) => (
        <span style={{ color: "green" }}>{price.toLocaleString("vi-VN")}đ</span>
      ),
    },

    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",

      render: (text: "active" | "inactive") =>
        text === "active" ? (
          <Tag color="green">Còn hàng</Tag>
        ) : (
          <Tag color="red">Hết hàng</Tag>
        ),
    },

    {
      title: "Hành động",
      key: "action",

      render: (_: unknown, record: Product) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Button
            size="small"
            type="primary"
            onClick={() => handleToggleStatus(record.id)}
          >
            Đánh dấu
          </Button>

          <Button size="small" danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
        <div></div>
      <div
        style={{
          background: "blue",
          color: "white",
          textAlign: "center",
          padding: "40px",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Quản lý Sản phẩm
      </div>

      <div style={{ padding: 20 }}>
        <div style={{ background: "#fffff" }}>
          <div
            style={{
              padding: "10px",
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "16px",
              marginBottom: "15px",
              borderRadius: "6px",
            }}
          >
            Thêm sản phẩm mới
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 20,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Input
              placeholder="Tên sản phẩm"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: 200 }}
            />
            <Input
              placeholder="Giá(đ)"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              style={{ width: 150 }}
            />
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "active" | "inactive")
              }
              style={{ padding: "6px 10px", borderRadius: 8 }}
            >
              <option value="active">Còn hàng</option>
              <option value="inactive">Hết hàng</option>
            </select>

            <Button type="primary" onClick={handleAdd}>
              Thêm
            </Button>
          </div>
        </div>

        <h3
          style={{ marginBottom: 15, fontWeight: "bold", textAlign: "center" }}
        >
          {" "}
          Danh sách sản phẩm
        </h3>
        <Table<Product>
          dataSource={products}
          columns={columns}
          rowKey="id"
          bordered
          pagination={{ defaultPageSize: 10, showSizeChanger: true }}
        />

        <div
          style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}
        ></div>
      </div>
    </div>
  );
}
