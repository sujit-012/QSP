class Stringcontainsonlydigits 
{
	public static void main(String[] args) 
	{
		String str = "1234567asj890";
		System.out.println(isContainDig(str));
	}
	
	public static boolean isContainDig(String str)
	{
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(!(ch >= '0' && ch <= '9'))
			{
				return false;
			}
		}
		
		return true;
	}
}
