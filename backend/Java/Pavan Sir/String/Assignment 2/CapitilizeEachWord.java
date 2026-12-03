class CapitilizeEachWord 
{
	public static void main(String[] args) 
	{
		String str = "java is programming language hello world welcome to java";
		System.out.println(capitilizeEachWord(str));
	}
	
	public static String capitilizeEachWord(String str)
	{
		String ans = "";
		char ch = (char) (str.charAt(0) - 32);
		ans = ans + ch;
		
		for(int i = 1; i < str.length(); i++)
		{
			ch = str.charAt(i);
			
			if(ch == ' ')
			{
				ans = ans + ch;
				i++;
				ch = (char) (str.charAt(i) - 32);
				ans = ans + ch;
			}
			else
			{
				ans = ans + ch;
			}
		}
		
		return ans;
	}
}
