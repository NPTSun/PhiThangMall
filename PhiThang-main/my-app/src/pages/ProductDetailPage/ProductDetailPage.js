import className from "classnames/bind";
import styles from "./ProductDetailPage.module.scss";
import { useEffect, useState } from "react";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import Button from "../../components/Button";
import { useParams } from "react-router-dom";
import * as ProductServices from "../../services/ProductServices"
import { Rate } from "antd";
import {useSelector} from 'react-redux'

const cx = className.bind(styles)

function ProductDetail() {
    const [image, setImage] = useState("https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg")
    const {id} = useParams()
    const [stateProduct, setStateProduct] = useState({})

    const fetchDetailProduct = async (id) => {
        const res = await ProductServices.getDetailProduct(id)
        if (res?.data){
            const {
                name,
                type,
                price = 0,
                description,
                discount = 0,
                sold = 0,
                countInStock,
                rating = 0,
                image
            } = res.data
            setStateProduct({
                name,
                type,
                price,
                description,
                discount,
                sold,
                countInStock,
                rating,
                image
            })
        }
    }

    const url = 
    [
        {src: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg", alt: "iphone 15"}, 
        {src: "https://cdn.topzone.vn/Products/Images/42/281570/s16/iphone-15-pink-1-2-650x650.png", alt: "iphone 15"}, 
        {src: "https://bachlongstore.vn/vnt_upload/product/10_2023/iii.png", alt: "iphone 15"}, 
        {src: "https://cdn.topzone.vn/Products/Images/42/342692/s16/iphone-17e-256gb-trang-thumb-650x650.png", alt: "iphone 15"},
        {src: "https://cdn-v2.didongviet.vn/files/products/2023/8/13/1/1694546055406_2_iphone_15_pro_xam_didongviet.jpg", alt: "iphone 15"},
        {src:"https://icdn.24h.com.vn/upload/3-2024/images/2024-09-27/iphone-15-pro-max-titan-xanh-6-1727403733-387-width740height495.jpg", alt: "iphone 15"}
    ]

    useEffect(() => {
        fetchDetailProduct(id)
    }, [])

    console.log("hehe", stateProduct)

    const handleImage = (src) => {
        setImage(src)
    }

    const [number, setNumber] = useState(0)

    const handlePlusQuantity = () => {
        setNumber(number => number+1)
    }

    const handleMinusQuantity = () => {
        if (number > 0){
            setNumber(number => number-1)
        }
    }

    const newPrice = stateProduct.price - (stateProduct.price * stateProduct.discount / 100)

    const user = useSelector((state) => state.user)

    return (
        <div className={cx('wrapper')}>
            <div className={cx('link_to_detail')}>
                Trang chủ
            </div>
            <div className={cx('detail')}>
                <div className={cx('detail_image')}>
                    <div className={cx('large_img_container')}>
                        <img className={cx('large_img')} src={stateProduct.image} alt="Detail product"/>
                    </div>
                    <div className={cx('small_img_container')}>
                        {url.map((img, index) => {
                            return(
                                <div key={index} className={cx('image_wrapper', {'active' : img.src === image})}>
                                    <img onClick={() => handleImage(img.src)} className={cx('small_img') } src={img.src} alt={img.alt}/>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className={cx('detail_product')}>
                        <h2 className={cx('title_product')}>{stateProduct.name}</h2>
                        <div className={cx('rated_star')}>
                            <Rate allowHalf disabled value={stateProduct.rating}/>
                        </div>
                        <span className={cx('status')}> | Đã bán {stateProduct.sold}</span>
                        <div className={cx('price_wraper')}>
                            <p className={cx('price', stateProduct.discount > 0 ? "oldPrice" : "")}>{stateProduct.price && stateProduct.price.toLocaleString()} đ</p>
                            {stateProduct.discount > 0 && <p className={cx("newPrice")}>{newPrice?.toLocaleString()} đ</p>}
                            {stateProduct.discount > 0 && <p className={cx("discount_tag")}>Giảm {`${stateProduct.discount}%`}</p>}
                        </div>
                        <span className={cx('to_address')}>Giao đến </span>
                        <span className={cx('address')}>{user?.address}</span>
                        <span> - </span>
                        <span className={cx('change_address')}>Đổi địa chỉ</span>
                        <div className={cx('quantity')}>
                            <p className={cx("title_number")}>Số lượng</p>
                            <div className={cx('minus')} onClick={handleMinusQuantity}>
                                <MinusOutlined />
                            </div>
                            <div className={cx('number')}>{number}</div>
                            <div className={cx('plus')} onClick={handlePlusQuantity}> 
                                <PlusOutlined />
                            </div>
                        </div>
                        <div className={cx('buy_btn')}>
                            <Button large primary>Chọn mua</Button>
                            <Button large outline>Mua trả sau</Button>
                        </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;