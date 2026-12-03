class CountOfWords
{
	public static void main(String[] args) 
	{
		String str = "java is programming language hello world welcome to java";
		System.out.println(countOfWords(str));
	}
	
	public static int countOfWords(String str)
	{
		str = str + " ";
		String word = "";
		int count = 0;
		
		for(int i = 0; i < str.length(); i++)
		{
			char ch = str.charAt(i);
			
			if(ch == ' ')
			{
				count++;
			}
		}
		
		return count;
	}
}
