package OOPS;

public class Helmet {
	String brand;
	double price;
	double wt;
	char size;
	
	public Helmet(String brand, double price, double wt, char size) {
		super();
		this.brand = brand;
		this.price = price;
		this.wt = wt;
		this.size = size;
	}
	
	public Helmet showBrand()
	{
		System.out.println(brand);
		return this;
	}
	
	public Helmet showPrice()
	{
		System.out.println(price);
		return this;
	}
	
	public Helmet showwt()
	{
		System.out.println(wt);
		return this;
	}
	
	public Helmet showSize()
	{
		System.out.println(size);
		return this;
	}
	
}
