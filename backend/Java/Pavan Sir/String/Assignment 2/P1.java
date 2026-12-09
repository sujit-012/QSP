class P1 
{
	public static void main(String[] args) 
	{
		final int num;
	//	System.out.println(num);
		num = 5;
		System.out.println(num);
		num = 7;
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
		int place = 1;
		
		while(num > 0)
		{
			ans = (num % 2) * place + ans;
			place *= 10;
			num /= 2;
		}
		
		return ans;
	}
	
	
	public static int binTODec(int num)
	{
		int ans = 0;
		int place = 1;
		
		while(num > 0)
		{
			ans = ans + (num % 10) * place;
			place *= 2;
			num /= 10;
		}
		
		return ans;
	}
	
	//         1
	//      1     1
	//    1    2    1
	//  1   2     2    1
	
	public static void pascal(int num)
	{
		for(int i = 0; i < num; i++)
		{
			for(int j = 0; j < num - i - 1; j++)
			{
				System.out.print(" " + " ");
			}
			
			int num1 = 1;
			for(int j = 0; j <= i; j++)
			{
				System.out.print(num1 + " " + " " + " ");
				num1 = num1 * (i - j)/(j + 1);

	
			}
			
			System.out.println();
		}
	}
	
	public static int fact(int num)
	{
		int ans = 1;
		
		while(num > 0)
		{
			ans *= num;
			num--;
		}
		
		return ans;
	}
	
	
//	*         *
//	* *     * *
//	* * * * * * 
//	* *     * *
//	*         *
	public static void butterFly(int num)
	{
		int star = 1;
		int space = num - 1;
		
		for(int i = 0; i < num; i++)
		{
			for(int j = 0; j < star; j++)
			{
				System.out.print("*" + " ");
			}
			
			for(int j = 0; j < space; j++)
			{
				System.out.print(" " + " ");
			}
			
			for(int j = 0; j < star; j++)
			{
				System.out.print("*" + " ");
			}
			
			if(i < num/2)
			{
				star++;
				space -= 2;
			}
			else
			{
				star--;
				space += 2;
			}
			
			System.out.println();
		}
	}
}

