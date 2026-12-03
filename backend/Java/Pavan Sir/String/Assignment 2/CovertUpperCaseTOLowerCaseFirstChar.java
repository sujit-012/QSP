class CovertUpperCaseTOLowerCaseFirstChar 
{
	public static void main(String[] args) 
	{
		String str = "JAVA IS A PROGRAMMING LANGUAGE HELLO WORLD WELCOME TO JAVA";
		System.out.println(convertUpperToLower(str));
	}
	
	public static String convertUpperToLower(String str)
	{
		String word = "";
		char ch = (char) (str.charAt(0) + 32);
		word = word + ch;
		
		for(int i = 1; i < str.length(); i++)
		{
			ch = str.charAt(i);
			
			if(ch == ' ')
			{
				word = word + ch;
				i++;
				ch = (char) (str.charAt(i) + 32);
				word = word + ch;
			}
			else
			{
				word = word + ch;
			}
		}
		
		return word;
	}
}
