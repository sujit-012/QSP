class P1 
{
	public static void main(String[] args) 
	{
		int num = 10;
		System.out.println(decToBin(num));
	}
	
	public static boolean isHappy(int num)
	{
		if(num != 1 && num != 4)
		{
			int sum =  0;
			
			while(num > 0)
			{
				sum += (num % 10) * (num % 10);
				num /= 10;
			}
			
			num = sum;
		}
		
		return num == 1;
	}
	
	public static boolean isMagic(int num)
	{
		while(num > 9)
		{
			int sum = 0;
			
			while(num > 0)
			{
				sum = sum + num%10;
				num /= 10;
			}
			
			num = sum;
		}
		
		
		return num == 1;
	}
	
	public static boolean isFascinating(int num, int i)
	{
		if(i > 9)
		{
			return true;
		}
		
		if(checkNum(num, i, 0))
		{
			return isFascinating(num, i + 1);
		}
		else
		{
			return false;
		}
	}
	
	
	public static boolean checkNum(int num, int i, int ct)
	{
		if(num == 0)
		{
			return ct != 0;
		}
		
		if(num%10 == i)
		{
			ct++;
		}
		
		return checkNum(num/10, i, ct);
	}
	
	public static int decToBin(int num)
	{
		int ans = 0;
		place = 1;
		
		while(num > 0)
		{
			ans = (num % 2) * place + ans;
			place *= 10;
			num /= 2;
		}
		
		return ans;
	}
}

