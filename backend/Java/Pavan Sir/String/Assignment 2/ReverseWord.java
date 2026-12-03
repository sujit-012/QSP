class ReverseWord
{
	public static void main(String[] args) 
	{
		String str = "JAVA IS A PROGRAMMING LANGUAGE HELLO WORLD WELCOME TO JAVA";
		System.out.println(reverseWord(str));
	}
	
	public static String reverseWord(String str)
	{
		str = str + " ";
		String ans = "";
		String word = "";

		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch != ' ')
			{
				word = word + ch;
			}
			else
			{
				StringBuilder sb = new StringBuilder(word);
				sb.reverse();
				ans = ans +sb.toString() + " ";
				word = "";
			}
		}
		
		return ans;
	}
}
